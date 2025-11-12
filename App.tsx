import React, { useState, useEffect, useCallback, createContext } from 'react';
import { Hotel, Room, User, Booking, TeamMember } from './types';
import { supabase, isSupabaseConfigured } from './services/supabaseClient';

import Header from './components/Header';
import Footer from './components/Footer';
import SearchBar from './components/SearchBar';
import HotelList from './components/HotelList';
import HotelDetail from './components/HotelDetail';
import BookingModal from './components/BookingModal';
import AuthModal from './components/AuthModal';
import LoadingSkeleton from './components/LoadingSkeleton';
import BookingConfirmation from './components/BookingConfirmation';
import MyBookings from './components/MyBookings';
import AdminDashboard from './components/AdminDashboard';
import ProfileModal from './components/ProfileModal';
import Deals from './components/Deals';
import AddHotelModal from './components/AddHotelModal';
import EditHotelModal from './components/EditHotelModal';
import Chatbot from './components/Chatbot';
import AboutUs from './components/AboutUs';
import ManageTeamModal from './components/ManageTeamModal';
import { ChatBubbleLeftRightIcon } from './components/icons';
import { LanguageContext, getTranslation, translations } from './locales';


type View = 'home' | 'hotelDetail' | 'myBookings' | 'adminDashboard' | 'deals' | 'aboutUs';

export const ThemeContext = createContext({
    theme: 'light',
    toggleTheme: () => {},
});


function App() {
    // Data and loading state
    const [hotels, setHotels] = useState<Hotel[]>([]);
    const [filteredHotels, setFilteredHotels] = useState<Hotel[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [teamMembers, setTeamMembers] = useState<TeamMember[]>([]);

    // UI and view state
    const [view, setView] = useState<View>('home');
    const [selectedHotel, setSelectedHotel] = useState<Hotel | null>(null);
    const [bookingRoom, setBookingRoom] = useState<Room | null>(null);
    const [isBookingConfirmed, setIsBookingConfirmed] = useState(false);
    const [showProfileModal, setShowProfileModal] = useState(false);
    const [showAddHotelModal, setShowAddHotelModal] = useState(false);
    const [editingHotel, setEditingHotel] = useState<Hotel | null>(null);
    const [isChatbotOpen, setIsChatbotOpen] = useState(false);
    const [showManageTeamModal, setShowManageTeamModal] = useState(false);
    
    // Theme and Language state
    const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');
    const [language, setLanguage] = useState(localStorage.getItem('language') || 'en');


    // Authentication and user state
    const [currentUser, setCurrentUser] = useState<User | null>(null);
    const [showAuthModal, setShowAuthModal] = useState(false);
    const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');

    // Booking data state (from database)
    const [allBookings, setAllBookings] = useState<Booking[]>([]);
    
    useEffect(() => {
        const root = window.document.documentElement;
        if (theme === 'dark') {
            root.classList.add('dark');
            document.body.className = 'dark:bg-slate-900';
        } else {
            root.classList.remove('dark');
            document.body.className = 'bg-gray-50';
        }
        localStorage.setItem('theme', theme);
    }, [theme]);

    useEffect(() => {
        document.documentElement.lang = language;
        document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
        localStorage.setItem('language', language);
    }, [language]);

    const toggleTheme = () => setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
    const toggleLanguage = () => setLanguage(prev => (prev === 'en' ? 'ar' : 'en'));
    const t = (key: keyof typeof translations.en) => getTranslation(language, key);

    // Fetch all data from Supabase on initial load
    useEffect(() => {
        const loadInitialData = async () => {
            if (!supabase) {
                setError("Supabase is not configured. Please check your environment variables in services/supabaseClient.ts");
                setIsLoading(false);
                return;
            }
            try {
                setIsLoading(true);
                setError(null);
                
                const [hotelsRes, teamRes, bookingsRes] = await Promise.all([
                    supabase.from('hotels').select('*'),
                    supabase.from('team_members').select('*'),
                    supabase.from('bookings').select('*, hotels(*)')
                ]);

                if (hotelsRes.error) throw hotelsRes.error;
                if (teamRes.error) throw teamRes.error;
                if (bookingsRes.error) throw bookingsRes.error;
                
                setHotels(hotelsRes.data as Hotel[]);
                setFilteredHotels(hotelsRes.data as Hotel[]);
                setTeamMembers(teamRes.data as TeamMember[]);

                // Robustly process bookings: Filter out any bookings where the associated hotel is null (e.g., deleted)
                const populatedBookings = bookingsRes.data
                    .filter((b: any) => b.hotels) // This is the crucial filter to prevent crashes
                    .map((b: any) => ({
                        ...b,
                        hotel: b.hotels 
                    })) as Booking[];
                
                setAllBookings(populatedBookings);

            } catch (err: any) {
                // Robust error handling to prevent "[object Object]"
                let errorMessage = "An unexpected error occurred while fetching data.";
                if (err instanceof Error) {
                    errorMessage = err.message;
                } else if (typeof err === 'object' && err !== null && 'message' in err) {
                    errorMessage = String(err.message);
                } else if (typeof err === 'string') {
                    errorMessage = err;
                }
                setError(errorMessage);
                console.error("Data fetching error:", err);
            } finally {
                setIsLoading(false);
            }
        };
        loadInitialData();
    }, []);

    // Listen to Supabase auth changes
    useEffect(() => {
        if (!supabase) return;

        const { data: authListener } = supabase.auth.onAuthStateChange(
            async (event, session) => {
                const sessionUser = session?.user;
                if (sessionUser) {
                     const isAdmin = sessionUser.email === 'superadmin@bookify.com';
                     setCurrentUser({
                        id: sessionUser.id,
                        email: sessionUser.email!,
                        name: sessionUser.user_metadata.full_name || 'User',
                        isAdmin: isAdmin,
                    });
                     if(isAdmin){
                        setView('adminDashboard');
                     }
                } else {
                    setCurrentUser(null);
                    setView('home');
                }
            }
        );

        return () => {
            authListener.subscription.unsubscribe();
        };
    }, []);

    // Auto-open chatbot on first visit per session
    useEffect(() => {
        const hasVisited = sessionStorage.getItem('bookify-visited');
        if (!hasVisited) {
            const timer = setTimeout(() => {
                setIsChatbotOpen(true);
            }, 3000); // Open after 3 seconds

            sessionStorage.setItem('bookify-visited', 'true');

            return () => clearTimeout(timer); // Cleanup timer if component unmounts
        }
    }, []);
    
    // Handlers
    const handleSearch = useCallback((filters: { destination: string; guests: number }) => {
        let results = hotels;
        if (filters.destination) {
            results = results.filter(hotel => 
                hotel.location.toLowerCase().includes(filters.destination.toLowerCase()) ||
                hotel.name.toLowerCase().includes(filters.destination.toLowerCase())
            );
        }
        if (filters.guests > 0) {
            results = results.filter(hotel => 
                hotel.rooms.some(room => room.capacity >= filters.guests)
            );
        }
        setFilteredHotels(results);
        setView('home');
        setSelectedHotel(null);
    }, [hotels]);
    
    const handleSelectHotel = (hotel: Hotel) => {
        setSelectedHotel(hotel);
        setView('hotelDetail');
        window.scrollTo(0, 0);
    };

    const handleBookRoom = (room: Room) => {
        if (!currentUser) {
            handleLoginClick();
        } else {
            setBookingRoom(room);
        }
    };

    const handleConfirmBooking = async (bookingDetails: { 
        checkIn: string; 
        checkOut: string; 
        guests: number;
        guestName: string;
        nationalId: string;
        phoneNumber: string;
        country: string;
    }) => {
        if (!supabase) return;
        if (currentUser && selectedHotel && bookingRoom) {
            try {
                const nights = (new Date(bookingDetails.checkOut).getTime() - new Date(bookingDetails.checkIn).getTime()) / (1000 * 3600 * 24);
                const totalPrice = nights * bookingRoom.price;

                const { data, error } = await supabase
                    .from('bookings')
                    .insert([{ 
                        hotel_id: selectedHotel.id,
                        room: bookingRoom, // Storing as JSONB
                        checkInDate: bookingDetails.checkIn,
                        checkOutDate: bookingDetails.checkOut,
                        guests: bookingDetails.guests,
                        user_id: currentUser.id,
                        user: currentUser, // Storing as JSONB for convenience
                        totalPrice,
                        guestName: bookingDetails.guestName,
                        nationalId: bookingDetails.nationalId,
                        phoneNumber: bookingDetails.phoneNumber,
                        country: bookingDetails.country,
                     }])
                    .select('*, hotels(*)')
                    .single();

                if (error) {
                    throw error;
                } 
                
                if (data) {
                    const newBooking = { ...data, hotel: data.hotels } as Booking;
                    setAllBookings(prev => [...prev, newBooking]);
                    setBookingRoom(null);
                    setIsBookingConfirmed(true);
                }
            } catch (err: any) {
                console.error("Error creating booking:", err);
                const errorMessage = err.message || JSON.stringify(err) || "An unknown error occurred.";
                setError(`Error creating booking: ${errorMessage}`);
            }
        }
    };
    
    const handleCloseConfirmation = () => {
        setIsBookingConfirmed(false);
        if (currentUser?.isAdmin) {
             setView('adminDashboard');
        } else {
             setView('myBookings');
        }
    };

    // Navigation Handlers
    const handleNavigateHome = () => {
        setView('home');
        setSelectedHotel(null);
    };

    const handleDealsClick = () => {
        setView('deals');
        setSelectedHotel(null);
    };
    
    const handleNavigateAboutUs = () => {
        setView('aboutUs');
        setSelectedHotel(null);
    };

    // Admin Handlers
    const handleAddNewHotel = async (newHotelData: Omit<Hotel, 'id' | 'imageUrls'> & { imageFiles: File[] }) => {
        if (!supabase) {
            setError("Supabase not configured");
            return;
        }
        try {
            setError(null);
            // 1. Upload images
            const uploadedImageUrls: string[] = [];
            for (const file of newHotelData.imageFiles) {
                const fileExt = file.name.split('.').pop();
                const randomName = `${Math.random().toString(36).substring(2)}-${Date.now()}.${fileExt}`;
                const filePath = `public/${randomName}`;
                
                const { error: uploadError } = await supabase.storage.from('hotel-images').upload(filePath, file);
                if (uploadError) {
                    throw new Error(`Image upload failed: ${uploadError.message}`);
                }
                const { data: { publicUrl } } = supabase.storage.from('hotel-images').getPublicUrl(filePath);
                uploadedImageUrls.push(publicUrl);
            }

            // 2. Insert hotel data with image URLs
            const hotelToInsert = {
                name: newHotelData.name,
                location: newHotelData.location,
                description: newHotelData.description,
                rating: newHotelData.rating,
                pricePerNight: newHotelData.pricePerNight,
                amenities: newHotelData.amenities,
                rooms: newHotelData.rooms.map((room, index) => ({ ...room, id: Date.now() + index, availability: true })),
                imageUrls: uploadedImageUrls,
            };

            const { data, error } = await supabase.from('hotels').insert([hotelToInsert]).select().single();

            if (error) {
                throw new Error(`Database insert failed: ${error.message}`);
            }
            if (data) {
                const newHotel = data as Hotel;
                setHotels(prev => [newHotel, ...prev]);
                setFilteredHotels(prev => [newHotel, ...prev]);
                setShowAddHotelModal(false);
            }
        } catch (err: any) {
             console.error('Error adding hotel:', err);
             const errorMessage = err.message || JSON.stringify(err) || "An unknown error occurred.";
             setError(`Error adding hotel: ${errorMessage}`);
        }
   };

   const handleEditHotelClick = (hotel: Hotel) => {
        setEditingHotel(hotel);
   };

    const handleUpdateHotel = async (updatedHotelData: Hotel, newImageFiles: File[]) => {
        if (!supabase) {
            setError("Supabase not configured");
            return;
        }
        try {
            setError(null);
            let finalImageUrls = updatedHotelData.imageUrls;

            // Upload new images if any
            if (newImageFiles.length > 0) {
                const uploadedImageUrls: string[] = [];
                 for (const file of newImageFiles) {
                    const fileExt = file.name.split('.').pop();
                    const randomName = `${Math.random().toString(36).substring(2)}-${Date.now()}.${fileExt}`;
                    const filePath = `public/${randomName}`;
                    
                    const { error: uploadError } = await supabase.storage.from('hotel-images').upload(filePath, file);
                    if (uploadError) {
                       throw new Error(`Image upload failed: ${uploadError.message}`);
                    }
                    const { data: { publicUrl } } = supabase.storage.from('hotel-images').getPublicUrl(filePath);
                    uploadedImageUrls.push(publicUrl);
                }
                finalImageUrls = [...finalImageUrls, ...uploadedImageUrls];
            }

            const hotelToUpdate = { ...updatedHotelData, imageUrls: finalImageUrls };
            
            const { data, error } = await supabase
                .from('hotels')
                .update(hotelToUpdate)
                .eq('id', updatedHotelData.id)
                .select()
                .single();

            if (error) {
                throw new Error(`Database update failed: ${error.message}`);
            }
            if (data) {
                const updatedHotel = data as Hotel;
                setHotels(prev => prev.map(h => h.id === updatedHotel.id ? updatedHotel : h));
                setFilteredHotels(prev => prev.map(h => h.id === updatedHotel.id ? updatedHotel : h));
                setEditingHotel(null);
            }
        } catch (err: any) {
            console.error('Error updating hotel:', err);
            const errorMessage = err.message || JSON.stringify(err) || "An unknown error occurred.";
            setError(`Error updating hotel: ${errorMessage}`);
        }
    };

    const handleCloseEditModal = () => {
        setEditingHotel(null);
    };

    const handleUpdateTeam = async (updatedTeam: Partial<TeamMember>[], newImages: (File | null)[]) => {
        if (!supabase) {
            setError("Supabase not configured");
            return;
        }
        try {
            setError(null);
            const processedMembers = await Promise.all(updatedTeam.map(async (member, index) => {
                const newImageFile = newImages[index];
                if (newImageFile) {
                     const fileExt = newImageFile.name.split('.').pop();
                     const randomName = `${Math.random().toString(36).substring(2)}-${Date.now()}.${fileExt}`;
                     const filePath = `public/team/${randomName}`;
                     
                     const { error: uploadError } = await supabase.storage.from('hotel-images').upload(filePath, newImageFile);
                     if (uploadError) {
                        throw new Error(`Image upload for ${member.name} failed: ${uploadError.message}`);
                     }
                     const { data: { publicUrl } } = supabase.storage.from('hotel-images').getPublicUrl(filePath);
                     return { ...member, imageUrl: publicUrl };
                }
                // If the imageUrl is a local blob URL, it means no new image was uploaded.
                // We shouldn't send this to the database. We find the original URL instead.
                if (member.imageUrl?.startsWith('blob:')) {
                    const originalMember = teamMembers.find(tm => tm.id === member.id);
                    return { ...member, imageUrl: originalMember?.imageUrl };
                }

                return member;
            }));
            
            // Filter out placeholder members that haven't been filled out
            const membersToUpsert = processedMembers.filter(m => m.name && m.universityId);


            const { data, error } = await supabase
                .from('team_members')
                .upsert(membersToUpsert, { defaultToNull: false })
                .select();

            if (error) {
                throw new Error(`Database update for team failed: ${error.message}`);
            }
            if (data) {
                setTeamMembers(data as TeamMember[]);
                setShowManageTeamModal(false);
            }
        } catch (err: any) {
            console.error('Error updating team:', err);
            const errorMessage = err.message || JSON.stringify(err) || "An unknown error occurred.";
            setError(`Error updating team: ${errorMessage}`);
        }
    };


    // Auth Handlers
    const handleLoginClick = () => { setAuthMode('login'); setShowAuthModal(true); };
    const handleSignUpClick = () => { setAuthMode('signup'); setShowAuthModal(true); };
    const handleCloseAuthModal = () => { setShowAuthModal(false); };
    
    const handleAuthSuccess = () => {
        setShowAuthModal(false);
        // The onAuthStateChange listener will handle setting the user and view
    };

    const handleLogout = async () => {
        if (!supabase) return;
        await supabase.auth.signOut();
        setCurrentUser(null);
        handleNavigateHome();
    };
    
    const handleUpdateUser = async (updatedData: { name: string; email: string }) => {
       if (!currentUser || !supabase) return;
       const { data, error } = await supabase.auth.updateUser({ 
           email: updatedData.email,
           data: { full_name: updatedData.name }
        });

       if (error) {
           console.error("Error updating user:", error);
           setError("Failed to update profile.");
       } else if (data.user) {
            const updatedUser = {
                ...currentUser,
                name: data.user.user_metadata.full_name,
                email: data.user.email!,
            };
            setCurrentUser(updatedUser);
       }
    };

    // Main render switch
    const renderContent = () => {
        switch(view) {
            case 'myBookings':
                return <MyBookings bookings={allBookings.filter(b => b.user?.id === currentUser?.id)} onNavigateHome={handleNavigateHome} />;
            case 'adminDashboard':
                return <AdminDashboard allBookings={allBookings} onNavigateHome={handleNavigateHome} onAddHotelClick={() => setShowAddHotelModal(true)} onManageTeamClick={() => setShowManageTeamModal(true)} />;
            case 'hotelDetail':
                return selectedHotel ? <HotelDetail hotel={selectedHotel} onBack={handleNavigateHome} onBook={handleBookRoom} currentUser={currentUser} /> : <HotelList hotels={filteredHotels} onSelectHotel={handleSelectHotel} currentUser={currentUser} onEditHotel={handleEditHotelClick} />;
            case 'deals':
                return <Deals hotels={filteredHotels} onSelectHotel={handleSelectHotel} onNavigateHome={handleNavigateHome} currentUser={currentUser} onEditHotel={handleEditHotelClick}/>;
            case 'aboutUs':
                return <AboutUs onNavigateHome={handleNavigateHome} teamMembers={teamMembers} />;
            case 'home':
            default:
                 if (currentUser?.isAdmin) {
                    return <HotelList hotels={filteredHotels} onSelectHotel={handleSelectHotel} currentUser={currentUser} onEditHotel={handleEditHotelClick} />;
                 }
                return <HotelList hotels={filteredHotels} onSelectHotel={handleSelectHotel} currentUser={currentUser} onEditHotel={handleEditHotelClick}/>;
        }
    };

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
        <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
            <div className="min-h-screen flex flex-col font-sans">
                <Header 
                    currentUser={currentUser}
                    onLoginClick={handleLoginClick}
                    onSignUpClick={handleSignUpClick}
                    onLogout={handleLogout}
                    onNavigateHome={handleNavigateHome}
                    onMyBookingsClick={() => setView('myBookings')}
                    onProfileClick={() => setShowProfileModal(true)}
                    onAdminDashboardClick={() => setView('adminDashboard')}
                    onDealsClick={handleDealsClick}
                    view={view}
                />
                <main className="flex-grow">
                     {!isSupabaseConfigured && (
                        <div className="bg-red-500 text-white text-center p-2 font-bold">
                            Supabase is not configured. Please add your credentials to services/supabaseClient.ts
                        </div>
                    )}
                    {view === 'home' && !currentUser?.isAdmin && (
                        <>
                            <div className="bg-indigo-700 h-60 w-full relative">
                                <img src="https://picsum.photos/1600/400" alt="Scenic view" className="w-full h-full object-cover opacity-30"/>
                                <div className="absolute inset-0 flex flex-col justify-center items-center text-white text-center px-4">
                                    <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">{t('heroTitle')}</h1>
                                    <p className="mt-2 text-lg md:text-xl opacity-90">{t('heroSubtitle')}</p>
                                </div>
                            </div>
                            <SearchBar onSearch={handleSearch} />
                        </>
                    )}
                    
                    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
                        {isLoading ? <LoadingSkeleton /> : error ? (
                            <div className="text-center text-red-500 bg-red-100 p-4 rounded-md">{error}</div>
                        ) : renderContent()}
                    </div>

                    {bookingRoom && selectedHotel && (
                        <BookingModal hotel={selectedHotel} room={bookingRoom} onClose={() => setBookingRoom(null)} onConfirm={handleConfirmBooking} />
                    )}
                    {isBookingConfirmed && <BookingConfirmation onClose={handleCloseConfirmation} />}
                    {showAuthModal && (
                        <AuthModal 
                            mode={authMode} 
                            onClose={handleCloseAuthModal}
                            onAuthSuccess={handleAuthSuccess}
                        />
                    )}
                    {showProfileModal && currentUser && (
                        <ProfileModal 
                            user={currentUser} 
                            onClose={() => setShowProfileModal(false)}
                            onUpdateUser={handleUpdateUser}
                        />
                    )}
                    {showAddHotelModal && currentUser?.isAdmin && (
                        <AddHotelModal
                            onClose={() => setShowAddHotelModal(false)}
                            onAddHotel={handleAddNewHotel}
                        />
                    )}
                    {editingHotel && currentUser?.isAdmin && (
                        <EditHotelModal
                            hotel={editingHotel}
                            onClose={handleCloseEditModal}
                            onUpdateHotel={handleUpdateHotel}
                        />
                    )}
                     {showManageTeamModal && currentUser?.isAdmin && (
                        <ManageTeamModal
                            teamMembers={teamMembers}
                            onClose={() => setShowManageTeamModal(false)}
                            onUpdateTeam={handleUpdateTeam}
                        />
                    )}
                </main>
                <Footer onNavigateAboutUs={handleNavigateAboutUs} />

                {!isChatbotOpen && (
                    <button
                        onClick={() => setIsChatbotOpen(true)}
                        className="fixed bottom-4 right-4 rtl:right-auto rtl:left-4 bg-indigo-600 text-white p-4 rounded-full shadow-lg hover:bg-indigo-700 transition transform hover:scale-110 z-40 animate-fade-in"
                        aria-label="Open AI chat assistant"
                    >
                        <ChatBubbleLeftRightIcon className="h-8 w-8" />
                    </button>
                )}
                {isChatbotOpen && <Chatbot onClose={() => setIsChatbotOpen(false)} hotels={hotels} />}
            </div>
        </LanguageContext.Provider>
        </ThemeContext.Provider>
    );
}

export default App;