import { Route, Routes } from 'react-router-dom'
import PublicLayout from '@/layouts/PublicLayout'
import AuthLayout from '@/layouts/AuthLayout'
import AdminLayout from '@/layouts/AdminLayout'
import BookingLayout from '@/layouts/BookingLayout'
import HomePage from '@/pages/public/HomePage'
import FeaturesPage from '@/pages/public/FeaturesPage'
import ServicesPage from '@/pages/public/ServicesPage'
import PricingPage from '@/pages/public/PricingPage'
import AboutPage from '@/pages/public/AboutPage'
import ContactPage from '@/pages/public/ContactPage'
import FAQPage from '@/pages/public/FAQPage'
import LegalPage from '@/pages/public/LegalPage'
import LoginPage from '@/pages/auth/LoginPage'
import RegisterPage from '@/pages/auth/RegisterPage'
import ForgotPasswordPage from '@/pages/auth/ForgotPasswordPage'
import SalonOnboardingPage from '@/pages/auth/SalonOnboardingPage'
import AdminOverviewPage from '@/pages/admin/AdminOverviewPage'
import AppointmentsPage from '@/pages/admin/AppointmentsPage'
import CalendarPage from '@/pages/admin/CalendarPage'
import ClientsPage from '@/pages/admin/ClientsPage'
import ClientDetailsPage from '@/pages/admin/ClientDetailsPage'
import StaffPage from '@/pages/admin/StaffPage'
import StaffDetailsPage from '@/pages/admin/StaffDetailsPage'
import AdminServicesPage from '@/pages/admin/AdminServicesPage'
import PaymentsPage from '@/pages/admin/PaymentsPage'
import ExpensesPage from '@/pages/admin/ExpensesPage'
import ReportsPage from '@/pages/admin/ReportsPage'
import SettingsPage from '@/pages/admin/SettingsPage'
import SalonSelectionPage from '@/pages/booking/SalonSelectionPage'
import SelectServicePage from '@/pages/booking/SelectServicePage'
import SelectStaffPage from '@/pages/booking/SelectStaffPage'
import DateTimePage from '@/pages/booking/DateTimePage'
import CustomerDetailsPage from '@/pages/booking/CustomerDetailsPage'
import BookingConfirmationPage from '@/pages/booking/BookingConfirmationPage'
import NotFoundPage from '@/pages/NotFoundPage'

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route index element={<HomePage />} />
        <Route path="features" element={<FeaturesPage />} />
        <Route path="services" element={<ServicesPage />} />
        <Route path="pricing" element={<PricingPage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="faq" element={<FAQPage />} />
        <Route path="terms" element={<LegalPage type="terms" />} />
        <Route path="privacy" element={<LegalPage type="privacy" />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>

      <Route element={<AuthLayout />}>
        <Route path="login" element={<LoginPage />} />
        <Route path="register" element={<RegisterPage />} />
        <Route path="forgot-password" element={<ForgotPasswordPage />} />
        <Route path="onboarding" element={<SalonOnboardingPage />} />
      </Route>

      <Route path="admin" element={<AdminLayout />}>
        <Route index element={<AdminOverviewPage />} />
        <Route path="appointments" element={<AppointmentsPage />} />
        <Route path="calendar" element={<CalendarPage />} />
        <Route path="clients" element={<ClientsPage />} />
        <Route path="clients/:id" element={<ClientDetailsPage />} />
        <Route path="staff" element={<StaffPage />} />
        <Route path="staff/:id" element={<StaffDetailsPage />} />
        <Route path="services" element={<AdminServicesPage />} />
        <Route path="payments" element={<PaymentsPage />} />
        <Route path="expenses" element={<ExpensesPage />} />
        <Route path="reports" element={<ReportsPage />} />
        <Route path="settings" element={<SettingsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>

      <Route path="book" element={<BookingLayout />}>
        <Route index element={<SalonSelectionPage />} />
        <Route path=":salonId/services" element={<SelectServicePage />} />
        <Route path=":salonId/staff" element={<SelectStaffPage />} />
        <Route path=":salonId/date-time" element={<DateTimePage />} />
        <Route path=":salonId/details" element={<CustomerDetailsPage />} />
        <Route path=":salonId/confirm" element={<BookingConfirmationPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
