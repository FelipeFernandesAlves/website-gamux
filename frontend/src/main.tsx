import { BrowserRouter } from 'react-router-dom'
import { createRoot } from 'react-dom/client'
import React from 'react'

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AppRouter } from './router';
import "./theme.css";
import { AuthProvider } from './features/user/components/AuthProvider';
import { CookiesProvider } from 'react-cookie';

const queryClient = new QueryClient()

function App() {
	return (
		<AuthProvider>
			<BrowserRouter>
				<AppRouter />
			</BrowserRouter>
		</AuthProvider>
	)
}

createRoot(document.getElementById('root')!).render(
	<React.StrictMode>
		<CookiesProvider defaultSetOptions={{ path: '/' }}>
			<QueryClientProvider client={queryClient} >
				<App />
			</QueryClientProvider>
		</CookiesProvider>
	</React.StrictMode>
)
