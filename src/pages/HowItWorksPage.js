import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import HowItWorks from '../components/HowItWorks/HowItWorks';
import Loading from '../components/Loading';

const HowItWorksPage = () => {
	const [isLoading, setIsLoading] = useState(true);

	useEffect(() => {
		const timer = setTimeout(() => {
			setIsLoading(false);
		}, 2000);
		return () => clearTimeout(timer);
	}, []);

	if (isLoading) {
		return <Loading />;
	}

	return (
		<>
			<Header />
			<HowItWorks />
			<Footer />
		</>
	);
};

export default HowItWorksPage;
