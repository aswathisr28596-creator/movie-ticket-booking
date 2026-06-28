import 'bootstrap/dist/css/bootstrap.min.css';
import Header from './components/Header';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Footer from './components/Footer';
import Home from './pages/Home';
import HomeCarousel from './pages/HomeCarousel';
import FavoriteMovie from './pages/FavoriteMovie';
import MovieProvider from './context/MovieProvider';
import DetailsOfMovie from './pages/DetailsOfMovie';
import Theaters from './pages/Theaters';
import SeatLayout from './pages/SeatLayout';
import Confirmation from './pages/Confirmation';
import Payment from './pages/Payment';
import BookingSuccess from './pages/BookingSuccess';
import TheaterDetails from './pages/TheaterDetails';
import Register from './pages/Register';
import Login from './pages/Login';
import PageNotFound from './pages/PageNotFound';
import ProtectedRoute from './components/ProtectedRoute';
import AuthProvider from './context/AuthProvider';
import Profile from './pages/Profile';
import UsersDetails from './admindashboard/UsersDetails';
import AdminHome from './admindashboard/AdminHome';
import AddTheater from './admindashboard/AddTheater';
import AdminTheaterDetails from './admindashboard/AdminTheaterDetails';
import AdminMovies from './admindashboard/AdminMovies';
import NowShowingMovies from './admindashboard/NowShowingMovies';
import ComingSoonMovies from './admindashboard/ComingSoonMovies';


function App() {

  return (
    < >
      <BrowserRouter>
        <AuthProvider>
          <MovieProvider>
            <Header />

            <div style={{ paddingTop: "120px" }}>
              <Routes>
                <Route path='/homecarousel' element={<HomeCarousel />} />
                <Route path='/' element={<Home />} />
                <Route path='/theaterdetails' element={<TheaterDetails />} />
                <Route path='/favoritemovie' element={
                  <ProtectedRoute>
                    <FavoriteMovie />
                  </ProtectedRoute>} />
                <Route path='/detailsofmovie/:id' element={<DetailsOfMovie />} />
                <Route path='/theaters/:id' element={<Theaters />} />
                <Route path='/seatlayout/:id' element={
                  <ProtectedRoute>
                    <SeatLayout />
                  </ProtectedRoute>} />
                <Route path='/confirmation/:id' element={
                  <ProtectedRoute>
                    <Confirmation />
                  </ProtectedRoute>
                } />
                <Route path='/payment/:id' element={
                  <ProtectedRoute>
                    <Payment />
                  </ProtectedRoute>
                } />
                <Route path='/bookingsuccess/:id' element={
                  <ProtectedRoute>
                    <BookingSuccess />
                  </ProtectedRoute>
                } />
                <Route path='/register' element={<Register />} />
                <Route path='/login' element={<Login />} />
                <Route path='/profile' element={
                  <ProtectedRoute>
                    <Profile />
                  </ProtectedRoute>} />
                <Route path='*' element={<PageNotFound />} />


                {/* Admin section */}

                <Route path='/adminhome' element={
                  <ProtectedRoute requiredRole={'admin'}>
                    <AdminHome />
                  </ProtectedRoute>
                } />

                <Route path='/usersdetails' element={
                  <ProtectedRoute requiredRole={'admin'}>
                    <UsersDetails />
                  </ProtectedRoute>
                } />
                <Route path='/addtheater' element={
                  <ProtectedRoute requiredRole={'admin'}>
                    <AddTheater />
                  </ProtectedRoute>
                } />
                <Route path='/admintheaterdetails' element={
                  <ProtectedRoute requiredRole={'admin'}>
                    <AdminTheaterDetails />
                  </ProtectedRoute>
                } />
                <Route path='/adminmovies' element={
                  <ProtectedRoute requiredRole={'admin'}>
                    <AdminMovies />
                  </ProtectedRoute>
                } />
                <Route path='/nowshowingmovies' element={
                  <ProtectedRoute requiredRole={'admin'}>
                    <NowShowingMovies />
                  </ProtectedRoute>
                } />
                <Route path='/comingsoonmovies' element={
                  <ProtectedRoute requiredRole={'admin'}>
                    <ComingSoonMovies />
                  </ProtectedRoute>
                } />



              </Routes>
            </div>

            <Footer />
          </MovieProvider>
        </AuthProvider>
      </BrowserRouter>

    </>
  )
}

export default App
