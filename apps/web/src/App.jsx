import React, { Suspense, lazy } from 'react';
import { Route, Routes, BrowserRouter as Router, Navigate } from 'react-router-dom';
import { Toaster } from 'sonner';
import ScrollToTop from '@/components/ScrollToTop.jsx';
import WebsiteAnalytics from '@/components/WebsiteAnalytics.jsx';

const UpdhanPage=lazy(()=>import('@/pages/UpdhanPage.jsx'));
const UpdhanRegistrationPage=lazy(()=>import('@/pages/UpdhanRegistrationPage.jsx'));
const UpdhanManagement=lazy(()=>import('@/pages/UpdhanManagement.jsx'));
const BriefChecklistPage = lazy(() => import('@/pages/BriefChecklistPage.jsx'));
const HomePage = lazy(() => import('@/pages/HomePage.jsx'));
const AboutPage = lazy(() => import('@/pages/AboutPage.jsx'));
const ServicesPage = lazy(() => import('@/pages/ServicesPage.jsx'));
const ParamVirChakraPage = lazy(() => import('@/pages/ParamVirChakraPage.jsx'));
const AyambilPage = lazy(() => import('@/pages/AyambilPage.jsx'));
const AyambilFamilyResponsePage=lazy(()=>import('@/pages/AyambilFamilyResponsePage.jsx'));
const AyambilAdminPage = lazy(() => import('@/pages/AyambilAdminPage.jsx'));
const AyambilEveningPage = lazy(() => import('@/pages/AyambilEveningPage.jsx'));
const AyambilPassDownloadPage = lazy(() => import('@/pages/AyambilPassDownloadPage.jsx'));
const PrivacyPolicyPage = lazy(() => import('@/pages/PrivacyPolicyPage.jsx'));
const AryavartPage = lazy(() => import('@/pages/AryavartPage.jsx'));
const AgencyPrivacyPolicyPage = lazy(() => import('@/pages/AgencyPrivacyPolicyPage.jsx'));
const AgencyTermsOfServicePage = lazy(() => import('@/pages/AgencyTermsOfServicePage.jsx'));

// const AdminPassGeneratorPage = lazy(() => import('@/pages/AdminPassGeneratorPage.jsx'));

const PVCLiveRedirect = lazy(() => import('@/pages/PVCLiveRedirect.jsx'));


const PageLoader = () => (
    <div
        className="min-h-screen flex items-center justify-center"
        role="status"
        aria-live="polite"
        aria-busy="true"
        style={{ backgroundColor: '#f8f6f0', color: '#244536' }}
    >
        <div className="flex flex-col items-center gap-4">
            <div className="w-8 h-8 rounded-full border-2 animate-spin" style={{ borderColor: '#d8cdb7', borderTopColor: '#ae682b' }} />
            <span className="text-sm font-semibold" lang="hi">पृष्ठ खुल रहा है…</span>
        </div>
    </div>
);

function App() {
    return (
        <Router>
            <WebsiteAnalytics />
            <ScrollToTop />
            <Suspense fallback={<PageLoader />}>
                <Routes>
<Route path="/vijaypataka-updhan-mahotsav" element={<UpdhanPage/>}/>
<Route path="/vijaypataka-updhan-mahotsav/registration" element={<UpdhanRegistrationPage/>}/>
<Route path="/admin/updhan" element={<UpdhanManagement/>}/>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/about" element={<AboutPage />} />
                    <Route path="/services" element={<ServicesPage />} />
                    <Route path="/project-brief-checklist" element={<BriefChecklistPage />} />
                    <Route path="/param-vir-chakra" element={<ParamVirChakraPage />} />
                    <Route path="/500-akhand-ayambil-vijayollas" element={<AyambilPage />} />
                    <Route path="/admin/ayambil" element={<AyambilAdminPage />} />
                    <Route path="/500-akhand-ayambil-vijayollas/respond" element={<AyambilFamilyResponsePage/>}/>
                    <Route path="/500-akhand-ayambil-vijayollas/manan-sanghvi" element={<AyambilEveningPage eventDate="2026-11-02" />} />
                    <Route path="/500-akhand-ayambil-vijayollas/sairam-dave" element={<AyambilEveningPage eventDate="2026-11-03" />} />
                    <Route path="/500-akhand-ayambil-vijayollas/passes" element={<AyambilPassDownloadPage />} />
                    <Route path="/privacy-policy" element={<AgencyPrivacyPolicyPage />} />
                    <Route path="/param-vir-chakra/privacy-policy" element={<PrivacyPolicyPage />} />
                    <Route path="/privacy" element={<AgencyPrivacyPolicyPage />} />
                    <Route path="/terms" element={<AgencyTermsOfServicePage />} />
                    {/* Aryavart Ka Gaurav Book Landing Page */}
<Route
    path="/aryavart-ka-gaurav"
    element={<AryavartPage />}
/>
                    {/* Disabled routes */}
                    {/* <Route path="/pass-collection" element={<Navigate to="/param-vir-chakra" replace />} /> */}
                    {/* <Route path="/admin/pass-generator" element={<AdminPassGeneratorPage />} /> */}
                    <Route path="/pvclive" element={<PVCLiveRedirect />} />
                    <Route path="*" element={<HomePage />} />
                </Routes>
            </Suspense>
            <Toaster position="bottom-right" theme="dark" />
        </Router>
    );
}

export default App;

