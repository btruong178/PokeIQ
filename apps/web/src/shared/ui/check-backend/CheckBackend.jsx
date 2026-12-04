/**
 * @file Module for backend utilities for PokeIQ.
 * @module Backend-Utils
 */
import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import 'shared/ui/check-backend/CheckBackend.css';
import axios from 'axios';
import ServiceDown from 'shared/ui/service-down/ServiceDown.jsx';

const healthCheckEndpoint = `/dynamoDB-api/health-check`;
/**
 * Checks whether the backend responds successfully.
 * @returns {Promise<boolean>} Whether the health endpoint returned HTTP 200.
 */
const defaultHealthCheck = async () => {
    try {
        const response = await axios.get(healthCheckEndpoint);
        return response.status === 200;
    } catch (err) {
        return false;
    }
};
/**
 * @memberof module:Backend-Utils
 * @description
 * Component that:
 * 1. Checks the connectivity to the backend API when components mount or when the route changes.
 * 2. Displays a loading spinner while checking the connection.
 * 3. Renders web app components if the backend is reachable, or shows a ServiceDown component if it is not.
 * @param {object} props - The props object
 * @param {React.ReactNode} props.children - The child components to render if the backend is reachable
 * @param {function(): Promise<boolean>} [props.healthCheck] - Overrides the default health request.
 * @returns {React.ReactNode} The loading state, fallback, or supplied children.
 */
const CheckBackend = ({ children, healthCheck = defaultHealthCheck }) => {
    const location = useLocation();
    const [backendUp, setBackendUp] = useState(null);



    useEffect(() => {
        let isMounted = true;
        const checkAPIConnection = async () => {
            setBackendUp(null);
            try {
                const isBackendUp = await healthCheck();
                if (isMounted) {
                    setBackendUp(isBackendUp);
                }
            } catch (err) {
                if (isMounted) {
                    setBackendUp(false);
                }
            }
        };

        checkAPIConnection();
        return () => {
            isMounted = false;
        };
    }, [location, healthCheck]);

    if (backendUp === null)
        return (
            <div className="loading-container">
                <h1 className="loading-text">Loading</h1>
                <div className="spinning-circle"></div>
            </div>
        );

    return backendUp ? children : <ServiceDown />;
};

export default CheckBackend;