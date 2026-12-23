import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import UserLayout from './layouts/UserLayout';
import Register from './pages/auth/Register';
import AdminLayout from './layouts/Adminlayout';
import UserManager from './pages/admin/User/UserManager';
const Profile = lazy(()=> import('./pages/user/Profile'));
const ShopPage = lazy(()=> import('./pages/user/proroductPage/ShopPage'));
const CheckOut = lazy(()=> import('./pages/user/CheckOut'));
const  Login = lazy(()=>import('./pages/auth/Login'))  ;
const About = lazy(() => import('./pages/user/About'));
// 2. Kỹ thuật Lazy Load: Chỉ tải code khi người dùng thực sự bấm vào trang đó
const Home = lazy(() => import('./pages/user/Home'));
const Cart = lazy(() => import('./pages/user/Cart') );
const CategoryManager = lazy(() => import('./pages/admin/Category/CategoryManager') );
const ProductManager = lazy(() => import('./pages/admin/Product/ProductManager') );
const OrderManager = lazy(() => import('./pages/admin/Orders/OrderManager') );
import ProductDetail from './pages/user/proroductPage/ProductDetail';
import UserOrderHistory from './pages/user/UserOrderHistory';
function App() {
  
  
return (
      <Suspense fallback={<div className="text-center p-10">Đang tải...</div>}>
        <Routes>
          <Route path="/" element={<UserLayout />}>
            <Route index element={<Home />} />
            <Route path="shop" element={<ShopPage />} />
            <Route path="about" element={<About />} />
            <Route path="profile" element={<Profile />} />
            <Route path="cart" element={<Cart />} />
            <Route path="checkout" element={<CheckOut />} />
            <Route path="orders" element={<UserOrderHistory />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            {/* <Route path="shoppage" element={<ShopPage />} /> */}
          </Route>
          <Route path = "/login" element={<Login />}/>
          <Route path = "/Register" element={<Register />}/>
          <Route path="/admin" element={<AdminLayout/>}>
            <Route path="categories" element={<CategoryManager/>}/>
            <Route path="Products" element={<ProductManager/>}/>
            <Route path="orders" element={<OrderManager/>}/>
            <Route path="users" element={<UserManager/>}/>
          </Route>
        </Routes>
      </Suspense>
  );}

export default App;