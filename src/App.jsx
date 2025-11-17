import {
  createBrowserRouter,
  Navigate,
  RouterProvider,
} from "react-router-dom";
import {
  QueryClient,
  QueryClientProvider,
 
} from '@tanstack/react-query'
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

import GlobalStyles from "./styles/GlobalStyles"
import Dashboard from "./pages/Dashboard"
import Account from "./pages/Account";
import Bookings from "./pages/Bookings";
import Booking from "./pages/Booking";

import Cabins from "./pages/Cabins";
import Login from "./pages/Login";
import Settings from "./pages/Settings";
import Users from "./pages/Users";
import PageNotFound from "./pages/PageNotFound";
import AppLayout from "./ui/AppLayout";
import { Toaster } from "react-hot-toast";
import Checkin from "./pages/Checkin";
import ProtectedRoute from "./ui/ProtectedRoute";
import { DarkModeProvider } from "./context/DarkModeContext";

const queryClient = new QueryClient({
  defaultOptions:{
    queries:{
      staleTime:0,
    }
  }
})
const router =  createBrowserRouter([
  {
  path: "/",
  element:<ProtectedRoute> <AppLayout /> </ProtectedRoute>, // your wrapper component
  children: [
   {
  index: true,
    element: <Navigate replace to="dashboard" />,
  },
  {
  path: "dashboard",
    element: <Dashboard />,
  },
   {
  path: "account",
    element: <Account />,
  },
   {
  path: "bookings",
    element: <Bookings />,
  },
  {
  path: "bookings/:bookingId",
    element: <Booking />,
  },
  {path: "checkin/:bookingId",
    element: <Checkin />,
  },
   {
  path: "cabins",
    element: <Cabins />,
  },
 
   {
  path: "settings",
    element: <Settings />,
  },
   {
  path: "users",
    element: <Users />,
  },
  
   ],
},
  {
  path: "/login",
    element: <Login />,
  },
   {
  path: "*",
    element: <PageNotFound />,
  },
    ]);


function App() {
  return (
     <DarkModeProvider>
     <QueryClientProvider client={queryClient}>
      <ReactQueryDevtools initialIsOpen={false}/>
      <GlobalStyles />
      <RouterProvider router={router} />
      <Toaster position="top-center" gutter={12} containerStyle={{
        margin: "8px"
      }} toastOptions={{
      success:{duration:3000},
      error:{duration:5000},
      style:{
        fontSize:"16px",
        maxWidth:"500px",
        padding:"16px 24px",
        backgroundColor:"var(--color-grey-0)",
        color:"var(--color-grey-700)"
      }}}/>
      </QueryClientProvider>
      </DarkModeProvider>
   
  );
}


export default App;
