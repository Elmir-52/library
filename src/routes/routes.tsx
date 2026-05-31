import { Route, Routes } from "react-router";
import MainView from "../views/main/MainView";
import FavoritesView from "../views/favorites/FavoritesView";
import BookDetailsView from "../views/details/BookDetailsView";


const AppRoutes = () => {
    const navigationRoutes = [
        { path: '/', element: <MainView />},
        { path: '/favorites', element: <FavoritesView />},
        { path: '/book_details', element: <BookDetailsView />}
    ];

    return <Routes> { navigationRoutes.map(route => <Route key={route.path} path={route.path} element={route.element} />) } </Routes>;
}

export default AppRoutes;