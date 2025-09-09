import { Routes, Route } from 'react-router';
import LandingPage from './pages/LandingPage';

const PageList = () => {
    return (
    <Routes>
        <Route path="/" element={<LandingPage />} />
    </Routes>
    );
};

export default PageList;