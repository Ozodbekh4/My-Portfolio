import { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import SkillsSection from '@/components/SkillsSection';
import ProjectsSection from '@/components/ProjectsSection';
import StatsSection from '@/components/StatsSection';
import GitHubSection from '@/components/GitHubSection';
import TimelineSection from '@/components/TimelineSection';
import BlogSection from '@/components/BlogSection';
import AIChatSection from '@/components/AIChatSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import EasterEgg from '@/components/EasterEgg';
import ParticleBackground from '@/components/ParticleBackground';
import LoadingScreen from '@/components/LoadingScreen';
import ScrollProgress from '@/components/ScrollProgress';
import ScrollReveal from '@/components/ScrollReveal';

const Index = () => {
	const [isDark, setIsDark] = useState(true);
	const [isLoading, setIsLoading] = useState(true);

	useEffect(() => {
		document.documentElement.classList.toggle('dark', isDark);
	}, [isDark]);

	useEffect(() => {
		const timer = setTimeout(() => setIsLoading(false), 2200);
		return () => clearTimeout(timer);
	}, []);

	return (
		<div className='min-h-screen bg-background text-foreground'>
			<LoadingScreen isLoading={isLoading} />
			<ParticleBackground />
			<ScrollProgress />
			<Navbar isDark={isDark} toggleTheme={() => setIsDark(!isDark)} />
			<HeroSection />
			<ScrollReveal>
				<AboutSection />
			</ScrollReveal>
			<ScrollReveal direction='right' delay={0.1}>
				<SkillsSection />
			</ScrollReveal>
			<ScrollReveal>
				<ProjectsSection />
			</ScrollReveal>
			<ScrollReveal direction='left'>
				<StatsSection />
			</ScrollReveal>
			<ScrollReveal>
				<GitHubSection />
			</ScrollReveal>
			<ScrollReveal direction='right'>
				<TimelineSection />
			</ScrollReveal>
			<ScrollReveal>
				<BlogSection />
			</ScrollReveal>
			<ScrollReveal>
				<ContactSection />
			</ScrollReveal>
			<Footer />
			<EasterEgg />
		</div>
	);
};

export default Index;
