import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Route, Switch, Redirect } from 'react-router-dom';
import WelcomePage from './pages/WelcomePage';
import SignInPage from './pages/SignInPage';
import SignUpPage from './pages/SignUpPage';
import DashboardPage from './pages/DashboardPage';
import Navigation from './components/Navigation';

const App = () => {
    const [user, setUser] = useState<string | null>(null);

    useEffect(() => {
        const storedUser = localStorage.getItem('username');
        if (storedUser) {
            setUser(storedUser);
        }
    }, []);

    const handleSignIn = (username: string) => {
        localStorage.setItem('username', username);
        setUser(username);
    };

    const handleSignOut = () => {
        localStorage.removeItem('username');
        setUser(null);
    };

    return (
        <Router>
            <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
                <Navigation user={user} onSignOut={handleSignOut} />
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                    <Switch>
                        <Route path="/" exact component={WelcomePage} />
                        <Route path="/signin">
                            {user ? <Redirect to="/dashboard" /> : <SignInPage onSignIn={handleSignIn} />}
                        </Route>
                        <Route path="/signup">
                            {user ? <Redirect to="/dashboard" /> : <SignUpPage onSignIn={handleSignIn} />}
                        </Route>
                        <Route path="/dashboard">
                            {user ? <DashboardPage user={user} /> : <Redirect to="/signin" />}
                        </Route>
                        <Redirect to="/" />
                    </Switch>
                </div>
            </div>
        </Router>
    );
};

export default App;