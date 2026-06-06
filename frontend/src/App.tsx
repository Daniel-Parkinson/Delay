import './App.scss'
import { Route, Routes } from 'react-router'
import Home from './components/pages/Home/Home'
import Account from './components/pages/Account/Account'
import AccountSelling from './components/pages/Account/AccountSelling/AccountSelling'
import Footer from './components/layout/Footer/Footer'
import ListingDetail from './components/pages/ListingDetail/ListingDetail'
import Header from './components/layout/Header/Header'
import CreateListing from './components/pages/CreateListing/CreateListing'
import EditListing from './components/pages/EditListing/EditListing'
import Search from './components/pages/Search/Search'
import Basket from './components/pages/Basket/Basket'
import OrderConfirmation from './components/pages/Order/OrderConfirmation/OrderConfirmations'
import OrderList from './components/pages/Order/OrderList/OrderList'
import OrderDetails from './components/pages/Order/OrderDetails/OrderDetails'
import AccountWatched from './components/pages/Account/AccountWatched/AccountWatched'
import AccountDetails from './components/pages/Account/AccountDetails/AccountDetails'

function App() {
  return (
    <>
    <Header />
    <main>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/search" element={<Search />} />
        <Route path="/order-confirmation" element={<OrderConfirmation />} />
        <Route path="/listing/:id" element={<ListingDetail />} />
        <Route path="/listing/create" element={<CreateListing />} />
        <Route path="/listing/edit/:id" element={<EditListing />} />
        <Route path="account" element={<Account />}>
          <Route path="details" element={<AccountDetails />} />
          <Route path="selling" element={<AccountSelling />} />
          <Route path="watched" element={<AccountWatched />} />
          <Route path="orders" element={<OrderList />} />
          <Route path="order/:id" element={<OrderDetails />} />
          <Route path="basket" element={<Basket />} />
        </Route>
      </Routes>
    </main>
    <Footer />
    </>
  )
}

export default App
