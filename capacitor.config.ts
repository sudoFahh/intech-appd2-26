import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
	appId: 'com.intech.app',
	appName: 'Wayne Enterprises',
	webDir: 'build',
	server: {
		url: 'https://intech-appd-26.vercel.app',
		cleartext: true
	}
};

export default config;