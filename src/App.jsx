import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router";
import Loader from "./extra/LoaderAll";
const AdminDashboard = lazy(() => import ("./Backup/AdminDashboard"));
const AdminDashboardStyle = lazy(() => import ("./Backup/AdminDashboardStyle"));
const ClubPublicRed = lazy(() => import ("./Backup/ClubPublicRed"));
const ClubPublicGreen = lazy(() => import ("./Backup/ClubPublicGreen"));
const ClubPublicBlue = lazy(() => import ("./Backup/ClubPublicBlue"));
const ClubPublicTeal = lazy(() => import ("./Backup/ClubPublicTeal"));
const ClubPublicOrange = lazy(() => import ("./Backup/ClubPublicOrange"));
const ClubPublicDark = lazy(() => import ("./Backup/ClubPublicDark"));
const BulletinCards = lazy(() => import ("./Backup/BulletinCards"));
const LoginPhotoHero = lazy(() => import ("./Backup/LoginPhotoHero"));
const PhotographerPublicPortfolio = lazy(() => import ("./Backup/PhotographerPublicPortfolio"));
const PhotographerProfileSetupMobile = lazy(() => import ("./Backup/PhotographerProfileSetupMobile"));
const ClubSettingsStyle = lazy(() => import ("./Backup/ClubSettingsStyle"));
// Photographer_App (mobile)
const PAHomeDashboard = lazy(() => import("./Photographer_App/home/HomeDashboard"));
const PAProfileHome = lazy(() => import("./Photographer_App/home/ProfileHome"));
const PABookingsCalendar = lazy(() => import("./Photographer_App/bookings/BookingsCalendar"));
const PAAddBooking = lazy(() => import("./Photographer_App/bookings/AddBooking"));
const PABookingDetail = lazy(() => import("./Photographer_App/bookings/BookingDetail"));
const PADayAgenda = lazy(() => import("./Photographer_App/bookings/DayAgenda"));
const PACheatSheetList = lazy(() => import("./Photographer_App/cheatsheet/CheatSheetList"));
const PACheatSheetAdd = lazy(() => import("./Photographer_App/cheatsheet/CheatSheetAdd"));
const PACheatSheetDetail = lazy(() => import("./Photographer_App/cheatsheet/CheatSheetDetail"));
const PALearningHub = lazy(() => import("./Photographer_App/learning/LearningHub"));
const PAAddClassLog = lazy(() => import("./Photographer_App/learning/AddClassLog"));
const PAAddInterest = lazy(() => import("./Photographer_App/learning/AddInterest"));
const PAAddPracticeLog = lazy(() => import("./Photographer_App/learning/AddPracticeLog"));
const PAPracticeLogDetail = lazy(() => import("./Photographer_App/learning/PracticeLogDetail"));
const PANoteDetail = lazy(() => import("./Photographer_App/learning/NoteDetail"));
const PAExploreClubs = lazy(() => import("./Photographer_App/clubs/ExploreClubs"));
const PACompetitionsDashboard = lazy(() => import("./Photographer_App/competitions/CompetitionsDashboard"));
const PACompetitionsList = lazy(() => import("./Photographer_App/competitions/CompetitionsList"));
const PACompetitionDetail = lazy(() => import("./Photographer_App/competitions/CompetitionDetail"));
const PAUploadCompetitionEntries = lazy(() => import("./Photographer_App/competitions/UploadCompetitionEntries"));
const PAMyCompetitionEntries = lazy(() => import("./Photographer_App/competitions/MyCompetitionEntries"));
const PACompetitionRounds = lazy(() => import("./Photographer_App/competitions/CompetitionRounds"));
const PAGearsList = lazy(() => import("./Photographer_App/gear/GearsList"));
const PAAddGear = lazy(() => import("./Photographer_App/gear/AddGear"));
const PAGearDetail = lazy(() => import("./Photographer_App/gear/GearDetail"));
const PAGearSelector = lazy(() => import("./Photographer_App/gear/GearSelector"));
const PAGearLibraryList = lazy(() => import("./Photographer_App/gear/GearLibraryList"));
const PAEventsDashboard = lazy(() => import("./Photographer_App/events/EventsDashboard"));
const PAEventsList = lazy(() => import("./Photographer_App/events/EventsList"));
const PAEventDetail = lazy(() => import("./Photographer_App/events/EventDetail"));
const PAMyPhotosFeed = lazy(() => import("./Photographer_App/gallery/MyPhotosFeed"));
const PANewImageUpload = lazy(() => import("./Photographer_App/gallery/NewImageUpload"));
const PAPhotoViewer = lazy(() => import("./Photographer_App/gallery/PhotoViewer"));
const PAAddSaleItem = lazy(() => import("./Photographer_App/sales/AddSaleItem"));
const PASaleItemDetail = lazy(() => import("./Photographer_App/sales/SaleItemDetail"));
const PAMySalesList = lazy(() => import("./Photographer_App/sales/MySalesList"));
const PAPlansDashboard = lazy(() => import("./Photographer_App/plans/PlansDashboard"));
const PAPlannedLocationList = lazy(() => import("./Photographer_App/plans/PlannedLocationList"));
const PAAddPlannedLocation = lazy(() => import("./Photographer_App/plans/AddPlannedLocation"));
const PAPlannedDayOutList = lazy(() => import("./Photographer_App/plans/PlannedDayOutList"));
const PAAddPlannedDayOut = lazy(() => import("./Photographer_App/plans/AddPlannedDayOut"));
const PAQRScanHub = lazy(() => import("./Photographer_App/qr/QRScanHub"));
const PAScanQRCamera = lazy(() => import("./Photographer_App/qr/ScanQRCamera"));
const PAMyProfileQR = lazy(() => import("./Photographer_App/qr/QRCodeCard").then((m) => ({ default: m.MyProfileQR })));
const PAPhotoRequestQR = lazy(() => import("./Photographer_App/qr/QRCodeCard").then((m) => ({ default: m.PhotoRequestQR })));
const PAPhotoQRList = lazy(() => import("./Photographer_App/qr/PhotoQRList"));
const PASettingsMenu = lazy(() => import("./Photographer_App/settings/SettingsMenu"));
const PASettingsWizard = lazy(() => import("./Photographer_App/settings/SettingsWizard"));
const PAProfileSettings = lazy(() => import("./Photographer_App/settings/ProfileSettings"));
const PASecuritySettings = lazy(() => import("./Photographer_App/settings/SecuritySettings"));
const PANotificationsList = lazy(() => import("./Photographer_App/notifications/NotificationsList"));
const PASignupWizard = lazy(() => import("./Photographer_App/onboarding/SignupWizard"));
const PAProfileSetupWizard = lazy(() => import("./Photographer_App/onboarding/ProfileSetupWizard"));
const PAWelcomeSplash = lazy(() => import("./Photographer_App/onboarding/WelcomeSplash"));
const PASignupPhotoHero = lazy(() => import("./Photographer_App/onboarding/SignupPhotoHero"));
const HomeRoute = lazy(() => import('./Ryton/HomeRoute'));
const EventPublic = lazy(() => import('./Ryton/EventPublic'));
const CompetitionPublic = lazy(() => import('./Ryton/CompetitionPublic'));
const GalleryPublic = lazy(() => import('./Ryton/GalleryPublic'));
const ClubPublic = lazy(() => import('./Ryton/ClubPublic'));
const NewsPublic = lazy(() => import('./Ryton/NewsPublic'));
const NoticePublic = lazy(() => import('./Ryton/NoticePublic'));
const EventSinglePublic = lazy(() => import('./Ryton/EventSinglePublic'));
const CompetitionSinglePublic = lazy(() => import('./Ryton/CompetitionSinglePublic'));
const NewsSinglePublic = lazy(() => import('./Ryton/NewsSinglePublic'));
const NoticeSinglePublic = lazy(() => import('./Ryton/NoticeSinglePublic'));
const ClubGalleryPublic = lazy(() => import('./Ryton/ClubGalleryPublic'));
const RytonClubGallerySingle = lazy(() => import('./Ryton/RytonClubGallerySingle'));
const MemberGalleryPublic = lazy(() => import('./Ryton/MemberGalleryPublic'));
const RytonMemberGallerySingle = lazy(() => import('./Ryton/MemberGallerySingle'));
const RytonCompetitionResults = lazy(() => import('./Ryton/RytonCompetitionResults'));
const RytonClubSlide = lazy(() => import('./Ryton/RytonClubSlide'));
const RytonMemberSlide = lazy(() => import('./Ryton/RytonMemberSlide'));
const RytonSingleResults = lazy(() => import('./Ryton/RytonSingleResults'));
const RytonResultSlide = lazy(() => import('./Ryton/RytonResultSlide'));
const LoginRoute = lazy(() => import('./Club_Admin/LoginRoute'));
const DashboardRoute = lazy(() => import('./Club_Admin/DashboardRoute'));
const EventRoute = lazy(() => import('./Club_Admin/EventRoute'));
const EventsAdd = lazy(() => import('./Club_Admin/EventsAdd'));
const EventSingle = lazy(() => import('./Club_Admin/EventSingle'));
const CompetitionsRoute = lazy(() => import('./Club_Admin/CompetitionsRoute'));
const CompetitionsEdit = lazy(() => import('./Club_Admin/CompetitionsEdit'));
const CompetitionSingle = lazy(() => import('./Club_Admin/CompetitionSingle'));
const CompetitionResultsGallery = lazy(() => import('./Club_Admin/CompetitionResultsGallery'));
const CompetitionScores = lazy(() => import('./Club_Admin/CompetitionScores'));
const CompetitionImageLightbox = lazy(() => import('./Club_Admin/CompetitionImageLightbox'));
const CompetitionCatalogSettings = lazy(() => import('./Club_Admin/CompetitionCatalogSettings'));
const MembersRoute = lazy(() => import('./Club_Admin/MembersRoute'));
const MemberAdd = lazy(() => import('./Club_Admin/MemberAdd'));
const MembersRequest = lazy(() => import('./Club_Admin/MembersRequest'));
const MemberSingle = lazy(() => import('./Club_Admin/MemberSingle'));
const MemberSingleRequest = lazy(() => import('./Club_Admin/MemberSingleRequest'));
const GalleryRoute = lazy(() => import('./Club_Admin/GalleryRoute'));
const ClubGalleryRoute = lazy(() => import('./Club_Admin/ClubGallery'));
const MemberGalleryRoute = lazy(() => import('./Club_Admin/MemberGallery'));
const NoticeRoute = lazy(() => import('./Club_Admin/NoticeRoute'));
const NewsRoute = lazy(() => import('./Club_Admin/NewsRoute'));
const NewsEdit = lazy(() => import('./Club_Admin/NewsEdit'));
const PageRoute = lazy(() => import('./Club_Admin/PagesRoute'));
const ClubRoute = lazy(() => import('./Club_Admin/ClubRoute'));
const Library = lazy(() => import('./Club_Admin/Library'));
const ProfileDashboard = lazy(() => import('./Photographer/ProfileDashboard'));
const PhotographerPortfolio = lazy(() => import('./Photographer/PhotographerPortfolio'));
const MySales = lazy(() => import('./Photographer/MySales'));
const PhotographerSaleAdd = lazy(() => import('./Photographer/PhotographerSaleAdd'));
const PhotographerSaleSingle = lazy(() => import('./Photographer/PhotographerSaleSingle'));
const PhotographerGear = lazy(() => import('./Photographer/PhotographerGear'));
const PhotographerGearAdd = lazy(() => import('./Photographer/PhotographerGearAdd'));
const PhotographerGearSingle = lazy(() => import('./Photographer/PhotographerGearSingle'));
const PhotographerGearList = lazy(() => import('./Photographer/PhotographerGearList'));
const PhotographerGearLibrary = lazy(() => import('./Photographer/PhotographerGearLibrary'));
const PhotographerLearning = lazy(() => import('./Photographer/PhotographerLearning'));
const PhotographerWishlistAdd = lazy(() => import('./Photographer/PhotographerWishlistAdd'));
const PhotographerCheatsheet = lazy(() => import('./Photographer/PhotographerCheatsheet'));
const PhotographerCheatSheetView = lazy(() => import('./Photographer/PhotographerCheatSheetView'));
const PhotographerCompetitions = lazy(() => import('./Photographer/PhotographerCompetitions'));
const PhotographerCompSingle = lazy(() => import('./Photographer/PhotographerCompSingle'));
const PhotographerCompEntries = lazy(() => import('./Photographer/PhotographerCompEntries'));
const PhotographerCheatsheetAdd = lazy(() => import('./Photographer/PhotographerCheatsheetAdd'));
const PhotographerInsights = lazy(() => import('./Photographer/PhotographerInsights'));
const LearningNotes = lazy(() => import('./Photographer/LearningNotes'));
const PostView = lazy(() => import('./Photographer/PostView'));
const PhotographerPlans = lazy(() => import('./Photographer/PhotographerPlans'));
const PhotographerPlanAdd = lazy(() => import('./Photographer/PhotographerPlanAdd'));
const PhotographerGallery = lazy(() => import('./Photographer/PhotographerGallery'));
const PhotographerGallerySingle = lazy(() => import('./Photographer/PhotographerGallerySingle'));
const PhotographerGalleryEdit = lazy(() => import('./Photographer/PhotographerGalleryEdit'));
const PhotographerEvent = lazy(() => import('./Photographer/PhotographerEvent'));
const PhotographerEventSingle = lazy(() => import('./Photographer/PhotographerEventSingle'));
const PostNotice = lazy(() => import('./Photographer/PostNotice'));
const PhotographerNoticeSingle = lazy(() => import('./Photographer/NoticeSingle'));
const PhotographerNoticeEdit = lazy(() => import('./Photographer/NoticeEdit'));
const PhotographerCalendar = lazy(() => import('./Photographer/PhotographerCalendar'));
const PhotographerCalendarAdd = lazy(() => import('./Photographer/PhotographerCalendarAdd'));
const PhotographerCalendarSingle = lazy(() => import('./Photographer/PhotographerCalendarSingle'));
const PhotoLibrary = lazy(() => import('./Photographer/PhotoLibrary'));
const NoticeSingle = lazy(() => import('./Club_Admin/NoticeSingle'));
const NoticeEdit = lazy(() => import('./Club_Admin/NoticeEdit'));
const NewsSingle = lazy(() => import('./Club_Admin/NewsSingle'));
const PageSingle = lazy(() => import('./Club_Admin/PageSingle'));
const PageEdit = lazy(() => import('./Club_Admin/PageEdit'));
const ClubSignup = lazy(() => import('./Club_Admin/ClubSignup'));
const ClubGallerySingle = lazy(() => import('./Club_Admin/ClubGallerySingle'));
const KamranGallerySingle = lazy(() => import('./Club_Admin/KamranGallerySingle'));
const Seasons = lazy(() => import('./Club_Admin/Seasons'));
const SingleSeason = lazy(() => import('./Club_Admin/SingleSeason'));
const SingleMemberEntries = lazy(() => import('./Club_Admin/SingleMemberEntries'));
const SingleEntryJudging = lazy(() => import('./Club_Admin/SingleEntryJudging'));
const JudgeDashboard = lazy(() => import('./Judge/JudgeDashboard'));
const JudgeClubCompetitions = lazy(() => import('./Judge/JudgeClubCompetitions'));
const JudgeCompetitionDetail = lazy(() => import('./Judge/JudgeCompetitionDetail'));
const JudgeCompetitionEdit = lazy(() => import('./Judge/JudgeCompetitionEdit'));
const JudgeCompetitionSubmissions = lazy(() => import('./Judge/JudgeCompetitionSubmissions'));
const JudgeImageScoring = lazy(() => import('./Judge/JudgeImageScoring'));
const JudgeProfile = lazy(() => import('./Judge/JudgeProfile'));
const JudgeSettings = lazy(() => import('./Judge/JudgeSettings'));
const ChangePassword = lazy(() => import('./ChangePassword'));
const SettingsRedirect = lazy(() => import('./SettingsRedirect'));
const SpeakerDashboard = lazy(() => import('./Speaker/SpeakerDashboard'));
const SpeakerClubEvents = lazy(() => import('./Speaker/SpeakerClubEvents'));
const SpeakerEventDetail = lazy(() => import('./Speaker/SpeakerEventDetail'));
const SpeakerEventEdit = lazy(() => import('./Speaker/SpeakerEventEdit'));
const SpeakerProfile = lazy(() => import('./Speaker/SpeakerProfile'));
const SpeakerSettings = lazy(() => import('./Speaker/SpeakerSettings'));
const ClubPublicHome = lazy(() => import('./ClubPublic/ClubPublicHome'));
const SuperDashboard = lazy(() => import('./Super/SuperDashboard'));
const SuperClubsList = lazy(() => import('./Super/SuperClubsList'));
const SuperClubEdit = lazy(() => import('./Super/SuperClubEdit'));
const SuperClubMembers = lazy(() => import('./Super/SuperClubMembers'));
const SuperProfilesList = lazy(() => import('./Super/SuperProfilesList'));
const SuperProfileDetail = lazy(() => import('./Super/SuperProfileDetail'));
const SuperProfileEdit = lazy(() => import('./Super/SuperProfileEdit'));
const SuperRoles = lazy(() => import('./Super/SuperRoles'));
const SuperGlobalSettings = lazy(() => import('./Super/SuperGlobalSettings'));
const SecretaryDashboard = lazy(() => import('./Secretary/SecretaryDashboard'));
const SecretaryCompetitionsList = lazy(() => import('./Secretary/SecretaryCompetitionsList'));
const SecretaryCompetitionDetail = lazy(() => import('./Secretary/SecretaryCompetitionDetail'));
const SecretaryCompetitionEdit = lazy(() => import('./Secretary/SecretaryCompetitionEdit'));
const SecretaryProfile = lazy(() => import('./Secretary/SecretaryProfile'));
const SecretarySettings = lazy(() => import('./Secretary/SecretarySettings'));
const SecretarySeasonResults = lazy(() => import('./Secretary/SecretarySeasonResults'));
const SecretaryCompetitionResults = lazy(() => import('./Secretary/SecretaryCompetitionResults'));
const SecretaryImageLightbox = lazy(() => import('./Secretary/SecretaryImageLightbox'));
const AdminWelcome = lazy(() => import('./Admin/AdminWelcome'));
const AdminLogin = lazy(() => import('./Admin/AdminLogin'));
const AdminSignup = lazy(() => import('./Admin/AdminSignup'));
const AdminClubOnboarding = lazy(() => import('./Admin/AdminClubOnboarding'));
const PhotographerSettings = lazy(() => import('./Photographer/PhotographerSettings'));
const PhotographerSignup = lazy(() => import('./Photographer/PhotographerSignup'));
const PhotographerLogin = lazy(() => import('./Photographer/PhotographerLogin'));
const MarketingHome = lazy(() => import('./Marketing/Home'));
const MarketingWhoAreYou = lazy(() => import('./Marketing/WhoAreYou'));
const MarketingPhotographerTeaser = lazy(() => import('./Marketing/PhotographerTeaser'));
const MarketingClubTeaser = lazy(() => import('./Marketing/ClubTeaser'));
function App() {
    return (
        <>
            <Suspense fallback={<Loader show={true} />}>
            <Routes>
                {/* Public Routes */}
                <Route path="/" element={<HomeRoute />} />
                <Route path="/rytonevent" element={<EventPublic />} />
                <Route path="/rytonevent/:id" element={<EventSinglePublic />} />
                <Route path="/rytoncomp" element={<CompetitionPublic />} />
                <Route path="/rytoncomp/:id" element={<CompetitionSinglePublic />} />
                <Route path="/rytongal" element={<GalleryPublic />} />
                <Route path="/rytongal/club" element={<ClubGalleryPublic />} />
                <Route path="/rytongal/club/:id" element={<RytonClubGallerySingle />} />
                <Route path="/rytongal/member" element={<MemberGalleryPublic />} />
                <Route path="/rytongal/member/:id" element={<RytonMemberGallerySingle />} />
                <Route path="/rytonnews" element={<NewsPublic />} />
                <Route path="/rytonnews/:id" element={<NewsSinglePublic />} />
                <Route path="/rytonnotice" element={<NoticePublic />} />
                <Route path="/rytonnotice/:id" element={<NoticeSinglePublic />} />
                <Route path="/rytonmemberslide" element={<RytonMemberSlide />} />
                <Route path="/rytonclub" element={<ClubPublic />} />
                <Route path="/rytoncomp/results" element={<RytonCompetitionResults />} />
                <Route path="/rytoncomp/results/:id" element={<RytonSingleResults />} />
                <Route path="/rytoncomp/result/slide" element={<RytonResultSlide />} />
                <Route path="/rytonclubslide" element={<RytonClubSlide />} />

                {/* Club Admin */}
                <Route path="/login" element={<LoginRoute />} />
                <Route path="/signup" element={<ClubSignup />} />
                <Route path="/dashboard" element={<DashboardRoute />} />
                <Route path="/event" element={<EventRoute />} />
                <Route path="/event/create" element={<EventsAdd />} />
                <Route path="/event/:id/edit" element={<EventsAdd />} />
                <Route path="/event/:id" element={<EventSingle />} />
                <Route path="/competitions" element={<CompetitionsRoute />} />
                <Route path="/competitions/:id/edit" element={<CompetitionsEdit />} />
                <Route path="/competitions/create" element={<CompetitionsEdit />} />
                <Route path="/competitions/:id" element={<CompetitionSingle />} />
                <Route path="/competitions/:id/results" element={<CompetitionResultsGallery />} />
                <Route path="/competitions/:id/scores" element={<CompetitionScores />} />
                <Route path="/competitions/:id/results/:entryId" element={<CompetitionImageLightbox />} />
                <Route path="/competitions/catalog" element={<CompetitionCatalogSettings />} />
                <Route path="/competitions/catalog/:catalogType" element={<CompetitionCatalogSettings />} />
                <Route path="/competitions/seasons" element={<Seasons />} />
                <Route path="/competitions/seasons/:id" element={<SingleSeason />} />
                <Route path="/competitions/seasons/:id/:memberCompId" element={<SingleMemberEntries />} />
                <Route path="/competitions/seasons/:id/:memberCompId/:entryId" element={<SingleEntryJudging />} />
                <Route path="/members" element={<MembersRoute />} />
                <Route path="/members/create" element={<MemberAdd />} />
                <Route path="/members/:id/edit" element={<MemberAdd />} />
                <Route path="/members/:id" element={<MemberSingle />} />
                <Route path="/members/request" element={<MembersRequest />} />
                <Route path="/members/request/:id" element={<MemberSingleRequest />} />
                <Route path="/gallery" element={<GalleryRoute />} />
                <Route path="/gallery/club" element={<ClubGalleryRoute />} />
                <Route path="/gallery/club/:id" element={<ClubGallerySingle />} />
                <Route path="/gallery/member" element={<MemberGalleryRoute />} />
                <Route path="/gallery/member/:id" element={<KamranGallerySingle />} />
                <Route path="/notices" element={<NoticeRoute />} />
                <Route path="/notices/:id" element={<NoticeSingle />} />
                <Route path="/notices/create" element={<NoticeEdit />} />
                <Route path="/notices/:id/edit" element={<NoticeEdit />} />
                <Route path="/news" element={<NewsRoute />} />
                <Route path="/news/:id/edit" element={<NewsEdit />} />
                <Route path="/news/create" element={<NewsEdit />} />
                <Route path="/news/:id" element={<NewsSingle />} />
                <Route path="/pages" element={<PageRoute />} />
                <Route path="/pages/:id" element={<PageSingle />} />
                <Route path="/pages/create" element={<PageEdit />} />
                <Route path="/pages/:id/edit" element={<PageEdit />} />
                <Route path="/club" element={<ClubRoute />} />
                <Route path="/library" element={<Library />} />

                {/* Member */}
                <Route path="/about" element={<ProfileDashboard />} />
                <Route path="/portfolio" element={<PhotographerPortfolio />} />
                <Route path="/gear" element={<PhotographerGear />} />
                <Route path="/gear/add" element={<PhotographerGearAdd />} />
                <Route path="/gear/list" element={<PhotographerGearList />} />
                <Route path="/gear/library" element={<PhotographerGearLibrary />} />
                <Route path="/gear/wishlist/add" element={<PhotographerWishlistAdd />} />
                <Route path="/gear/wishlist/:id/edit" element={<PhotographerWishlistAdd />} />
                <Route path="/gear/:id" element={<PhotographerGearSingle />} />
                <Route path="/gear/:id/edit" element={<PhotographerGearAdd />} />
                <Route path="/my-sales" element={<MySales />} />
                <Route path="/my-sales/add" element={<PhotographerSaleAdd />} />
                <Route path="/my-sales/:id" element={<PhotographerSaleSingle />} />
                <Route path="/my-sales/:id/edit" element={<PhotographerSaleAdd />} />
                <Route path="/cheatsheet" element={<PhotographerCheatsheet />} />
                <Route path="/cheatsheet/add" element={<PhotographerCheatsheetAdd />} />
                <Route path="/cheatsheet/:id" element={<PhotographerCheatSheetView />} />
                <Route path="/cheatsheet/:id/edit" element={<PhotographerCheatsheetAdd />} />
                <Route path="/learn" element={<PhotographerLearning />} />
                <Route path="/notebook" element={<LearningNotes />} />
                <Route path="/insights" element={<PhotographerInsights />} />
                <Route path="/post" element={<PostView />} />
                <Route path="/notice" element={<PostNotice />} />
                <Route path="/notice/:id" element={<PhotographerNoticeSingle />} />
                <Route path="/notice/:id/edit" element={<PhotographerNoticeEdit />} />
                <Route path="/notice/add" element={<PhotographerNoticeEdit />} />
                <Route path="/plans" element={<PhotographerPlans />} />
                <Route path="/plans/add" element={<PhotographerPlanAdd />} />
                <Route path="/my-gallery" element={<PhotographerGallery />} />
                <Route path="/my-gallery/:id" element={<PhotographerGallerySingle />} />
                <Route path="/my-gallery/:id/edit" element={<PhotographerGalleryEdit />} />
                <Route path="/my-events" element={<PhotographerEvent />} />
                <Route path="/my-events/:id" element={<PhotographerEventSingle />} />
                <Route path="/my-competitions" element={<PhotographerCompetitions />} />
                <Route path="/my-competitions/:id" element={<PhotographerCompSingle />} />
                <Route path="/my-competitions/:id/entries" element={<PhotographerCompEntries />} />
                <Route path="/calendar" element={<PhotographerCalendar />} />
                <Route path="/calendar/create" element={<PhotographerCalendarAdd />} />
                <Route path="/calendar/:id" element={<PhotographerCalendarSingle />} />
                <Route path="/calendar/:id/edit" element={<PhotographerCalendarAdd />} />
                <Route path="/settings/photo" element={<PhotographerSettings/>} />
                <Route path="/signup/photo" element={<PhotographerSignup/>} />
                <Route path="/Photographer/login" element={<PhotographerLogin/>} />
                <Route path="/photo-library" element={<PhotoLibrary />} />

                {/* Welcome */}
                <Route path="/welcome" element={<MarketingHome/>} />
                <Route path="/welcome/choose" element={<MarketingWhoAreYou/>} />
                <Route path="/welcome/photographer" element={<MarketingPhotographerTeaser/>} />
                <Route path="/welcome/club" element={<MarketingClubTeaser/>} />

                {/* Judge */}
                <Route path="/judge" element={<JudgeDashboard />} />
                <Route path="/judge/dashboard" element={<JudgeDashboard />} />
                <Route path="/judge/competitions" element={<JudgeClubCompetitions />} />
                <Route path="/judge/clubs/:clubId/competitions" element={<JudgeClubCompetitions />} />
                <Route path="/judge/competitions/:competitionId" element={<JudgeCompetitionDetail />} />
                <Route path="/judge/competitions/:competitionId/edit" element={<JudgeCompetitionEdit />} />
                <Route path="/judge/competitions/:competitionId/submissions" element={<JudgeCompetitionSubmissions />} />
                <Route path="/judge/competitions/:competitionId/submissions/:entryId" element={<JudgeImageScoring />} />
                <Route path="/judge/profile" element={<JudgeProfile />} />
                <Route path="/judge/settings" element={<JudgeSettings />} />
                <Route path="/change-password" element={<ChangePassword />} />
                <Route path="/settings" element={<SettingsRedirect />} />

                {/* Speaker */}
                <Route path="/speaker" element={<SpeakerDashboard />} />
                <Route path="/speaker/dashboard" element={<SpeakerDashboard />} />
                <Route path="/speaker/events" element={<SpeakerClubEvents />} />
                <Route path="/speaker/clubs/:clubId/events" element={<SpeakerClubEvents />} />
                <Route path="/speaker/events/create" element={<SpeakerEventEdit />} />
                <Route path="/speaker/events/:eventId" element={<SpeakerEventDetail />} />
                <Route path="/speaker/profile" element={<SpeakerProfile />} />
                <Route path="/speaker/settings" element={<SpeakerSettings />} />
                <Route path="/speaker/events/:eventId/edit" element={<SpeakerEventEdit />} />

                {/* Club Public */}
                <Route path="/club-public" element={<ClubPublicHome />} />

                {/* Super Admin */}
                <Route path="/super" element={<SuperDashboard />} />
                <Route path="/super/dashboard" element={<SuperDashboard />} />
                <Route path="/super/clubs" element={<SuperClubsList />} />
                <Route path="/super/clubs/create" element={<SuperClubEdit />} />
                <Route path="/super/clubs/:clubId/edit" element={<SuperClubEdit />} />
                <Route path="/super/clubs/:clubId/members" element={<SuperClubMembers />} />
                <Route path="/super/profiles" element={<SuperProfilesList />} />
                <Route path="/super/profiles/:profileId" element={<SuperProfileDetail />} />
                <Route path="/super/profiles/:profileId/edit" element={<SuperProfileEdit />} />
                <Route path="/super/roles" element={<SuperRoles />} />
                <Route path="/super/settings" element={<SuperGlobalSettings />} />

                {/* Competition Secretary */}
                <Route path="/secretary" element={<SecretaryDashboard />} />
                <Route path="/secretary/dashboard" element={<SecretaryDashboard />} />
                <Route path="/secretary/competitions" element={<SecretaryCompetitionsList />} />
                <Route path="/secretary/clubs/:clubId/competitions" element={<SecretaryCompetitionsList />} />
                <Route path="/secretary/competitions/:competitionId" element={<SecretaryCompetitionDetail />} />
                <Route path="/secretary/competitions/:competitionId/edit" element={<SecretaryCompetitionEdit />} />
                <Route path="/secretary/competitions/:competitionId/results" element={<SecretarySeasonResults />} />
                <Route path="/secretary/competitions/:competitionId/scores" element={<SecretaryCompetitionResults />} />
                <Route path="/secretary/competitions/:competitionId/results/:entryId" element={<SecretaryImageLightbox />} />
                <Route path="/secretary/profile" element={<SecretaryProfile />} />
                <Route path="/secretary/settings" element={<SecretarySettings />} />

                {/* Admin (auth + club onboarding) */}
                <Route path="/admin" element={<AdminWelcome />} />
                <Route path="/admin/welcome" element={<AdminWelcome />} />
                <Route path="/admin/login" element={<AdminLogin />} />
                <Route path="/admin/signup" element={<AdminSignup />} />
                <Route path="/admin/onboarding" element={<AdminClubOnboarding />} />

                {/*  Backup */}
                <Route path="/backup/dashboard" element={<AdminDashboard />} />
                <Route path="/backup/dashboardstyle" element={<AdminDashboardStyle />} />
                <Route path="/backup/club-red" element={<ClubPublicRed />} />
                <Route path="/backup/club-green" element={<ClubPublicGreen />} />
                <Route path="/backup/club-blue" element={<ClubPublicBlue />} />
                <Route path="/backup/club-teal" element={<ClubPublicTeal />} />
                <Route path="/backup/club-orange" element={<ClubPublicOrange />} />
                <Route path="/backup/club-dark" element={<ClubPublicDark />} />
                <Route path="/backup/bulletins" element={<BulletinCards />} />
                <Route path="/backup/login-hero" element={<LoginPhotoHero />} />
                <Route path="/backup/photographer-portfolio/:id" element={<PhotographerPublicPortfolio />} />
                <Route path="/backup/profile-setup" element={<PhotographerProfileSetupMobile />} />
                <Route path="/backup/club-settings" element={<ClubSettingsStyle />} />

                {/* Photographer_App (mobile) */}
                <Route path="/photographer-app" element={<PAHomeDashboard />} />
                <Route path="/photographer-app/profile-home" element={<PAProfileHome />} />
                <Route path="/photographer-app/bookings" element={<PABookingsCalendar />} />
                <Route path="/photographer-app/bookings/add" element={<PAAddBooking />} />
                <Route path="/photographer-app/bookings/:id" element={<PABookingDetail />} />
                <Route path="/photographer-app/bookings/day/:date" element={<PADayAgenda type="events" />} />
                <Route path="/photographer-app/competitions-calendar/:date" element={<PADayAgenda type="competitions" />} />
                <Route path="/photographer-app/events-calendar/:date" element={<PADayAgenda type="events" />} />
                <Route path="/photographer-app/cheatsheet" element={<PACheatSheetList />} />
                <Route path="/photographer-app/cheatsheet/add" element={<PACheatSheetAdd />} />
                <Route path="/photographer-app/cheatsheet/:id" element={<PACheatSheetDetail />} />
                <Route path="/photographer-app/learning" element={<PALearningHub />} />
                <Route path="/photographer-app/learning/classlog/add" element={<PAAddClassLog />} />
                <Route path="/photographer-app/learning/interest/add" element={<PAAddInterest />} />
                <Route path="/photographer-app/learning/practicelog/add" element={<PAAddPracticeLog />} />
                <Route path="/photographer-app/learning/practicelog/:id" element={<PAPracticeLogDetail />} />
                <Route path="/photographer-app/learning/notes/:id" element={<PANoteDetail />} />
                <Route path="/photographer-app/clubs" element={<PAExploreClubs />} />
                <Route path="/photographer-app/competitions" element={<PACompetitionsDashboard />} />
                <Route path="/photographer-app/competitions/list" element={<PACompetitionsList />} />
                <Route path="/photographer-app/competitions/entries" element={<PAMyCompetitionEntries />} />
                <Route path="/photographer-app/competitions/rounds" element={<PACompetitionRounds />} />
                <Route path="/photographer-app/competitions/:id" element={<PACompetitionDetail />} />
                <Route path="/photographer-app/competitions/:id/upload" element={<PAUploadCompetitionEntries />} />
                <Route path="/photographer-app/gear" element={<PAGearsList />} />
                <Route path="/photographer-app/gear/add" element={<PAAddGear />} />
                <Route path="/photographer-app/gear/selector" element={<PAGearSelector />} />
                <Route path="/photographer-app/gear/library" element={<PAGearLibraryList />} />
                <Route path="/photographer-app/gear/:id" element={<PAGearDetail />} />
                <Route path="/photographer-app/events" element={<PAEventsDashboard />} />
                <Route path="/photographer-app/events/list" element={<PAEventsList />} />
                <Route path="/photographer-app/events/:id" element={<PAEventDetail />} />
                <Route path="/photographer-app/photos" element={<PAMyPhotosFeed />} />
                <Route path="/photographer-app/photos/new" element={<PANewImageUpload />} />
                <Route path="/photographer-app/photos/:id" element={<PAPhotoViewer />} />
                <Route path="/photographer-app/sales" element={<PAMySalesList />} />
                <Route path="/photographer-app/sales/add" element={<PAAddSaleItem />} />
                <Route path="/photographer-app/sales/:id" element={<PASaleItemDetail />} />
                <Route path="/photographer-app/plans" element={<PAPlansDashboard />} />
                <Route path="/photographer-app/plans/locations" element={<PAPlannedLocationList />} />
                <Route path="/photographer-app/plans/locations/add" element={<PAAddPlannedLocation />} />
                <Route path="/photographer-app/plans/dayouts" element={<PAPlannedDayOutList />} />
                <Route path="/photographer-app/plans/dayouts/add" element={<PAAddPlannedDayOut />} />
                <Route path="/photographer-app/qr" element={<PAQRScanHub />} />
                <Route path="/photographer-app/qr/scan" element={<PAScanQRCamera />} />
                <Route path="/photographer-app/qr/profile" element={<PAMyProfileQR />} />
                <Route path="/photographer-app/qr/requests" element={<PAPhotoRequestQR />} />
                <Route path="/photographer-app/qr/photos" element={<PAPhotoQRList />} />
                <Route path="/photographer-app/settings" element={<PASettingsMenu />} />
                <Route path="/photographer-app/settings/wizard" element={<PASettingsWizard />} />
                <Route path="/photographer-app/settings/profile" element={<PAProfileSettings />} />
                <Route path="/photographer-app/settings/security" element={<PASecuritySettings />} />
                <Route path="/photographer-app/notifications" element={<PANotificationsList />} />
                <Route path="/photographer-app/onboarding/signup" element={<PASignupWizard />} />
                <Route path="/photographer-app/onboarding/profile-setup" element={<PAProfileSetupWizard />} />
                <Route path="/photographer-app/welcome" element={<PAWelcomeSplash />} />
                <Route path="/photographer-app/login-hero" element={<LoginPhotoHero />} />
                <Route path="/photographer-app/signup-hero" element={<PASignupPhotoHero />} />
            </Routes>
            </Suspense>
        </>
    )
}
export default App
