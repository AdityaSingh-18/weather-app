import { useEffect, useState } from "react";
import { ActivityIndicator, Image, Pressable, Text, View } from "react-native";
import {
    Droplets,
    ThermometerSun,
    Wind,
    Sunrise,
    Sunset,
    X,
} from "lucide-react-native";

import type { WeatherDetailsType } from "../types/Weather";

type WeatherDetailsProps = {
    city: string;
    setCity: React.Dispatch<React.SetStateAction<string>>;
    details: WeatherDetailsType | null;
    setDetails: React.Dispatch<React.SetStateAction<WeatherDetailsType | null>>;
};


export default function WeatherDetails({
    city,
    setCity,
    details,
    setDetails,
}: WeatherDetailsProps) {
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    
    const apiKey = process.env.EXPO_PUBLIC_OPENWEATHER_API_KEY;
    
    useEffect(() => {
        async function fetchWeather() {
            if (!city.trim()) {
                setError("Please enter a valid city name.");
                setDetails(null);
                return;
            }

            try {
                setLoading(true);
                setError(null);

                const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

                const response = await fetch(url);
                const data = await response.json();

                if (!response.ok) {
                    if (response.status === 404) {
                        setError("City not found.");
                    } else {
                        setError("Something went wrong. Please try again.");
                    }

                    setDetails(null);
                    return;
                }

                setDetails({
                    city: data.name,
                    country: data.sys.country,
                    temperature: data.main.temp,
                    feels_like: data.main.feels_like,
                    humidity: data.main.humidity,
                    wind_speed: data.wind.speed,
                    sunrise: new Date(
                        data.sys.sunrise * 1000
                    ).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                    }),
                    sunset: new Date(
                        data.sys.sunset * 1000
                    ).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                    }),
                    description: data.weather[0].description,
                    icon: data.weather[0].icon,
                });
            } catch (err) {
                setError("Something went wrong. Please try again.");
                setDetails(null);
            } finally {
                setLoading(false);
            }
        }

        fetchWeather();
    }, [city, apiKey, setDetails]);

    const clearDetails = () => {
        setDetails(null);
        setCity("");
        setError(null);
    };

    if (loading) {
        return (
            <View className="mt-8 items-center rounded-3xl bg-black/25 p-6">
                <ActivityIndicator size="large" color="#ffffff" />

                <Text className="mt-4 text-base font-semibold text-white">
                    Loading weather...
                </Text>
            </View>
        );
    }

    if (error) {
        return (
            <View className="mt-8 rounded-3xl bg-red-500/25 p-5">
                <Text className="text-center text-lg font-bold text-white">
                    {error}
                </Text>
            </View>
        );
    }

    if (!details) {
        return null;
    }

    return (
        <View className="mt-8 rounded-3xl bg-white/15 p-5">
            <View className="flex-row items-start justify-between">
                <View className="flex-1 pr-3">
                    <Text className="text-2xl font-bold text-white">
                        {details.city}
                    </Text>

                    <Text className="mt-1 text-base text-white/75">
                        {details.country}
                    </Text>
                </View>

                <Pressable
                    onPress={clearDetails}
                    className="h-10 w-10 items-center justify-center rounded-full bg-white/20 active:bg-red-500"
                >
                    <X size={22} color="white" strokeWidth={3} />
                </Pressable>
            </View>

            <View className="items-center">
                <Text className="text-7xl font-bold text-white">
                    {Math.round(details.temperature)}°
                </Text>

                <Text className="mt-2 text-lg capitalize text-white/85">
                    {details.description}
                </Text>
            </View>

            <View className="mt-7 rounded-3xl bg-black/20 p-4">
                <View className="flex-row items-center">
                    <ThermometerSun size={22} color="white" />

                    <Text className="ml-3 text-base font-semibold text-white">
                        Feels like {Math.round(details.feels_like)}°C
                    </Text>
                </View>
            </View>

            <View className="mt-4 flex-row gap-3">
                <InfoCard
                    icon={<Droplets size={22} color="white" />}
                    label="Humidity"
                    value={`${details.humidity}%`}
                />

                <InfoCard
                    icon={<Wind size={22} color="white" />}
                    label="Wind"
                    value={`${details.wind_speed} m/s`}
                />
            </View>

            <View className="mt-3 flex-row gap-3">
                <InfoCard
                    icon={<Sunrise size={22} color="white" />}
                    label="Sunrise"
                    value={details.sunrise}
                />

                <InfoCard
                    icon={<Sunset size={22} color="white" />}
                    label="Sunset"
                    value={details.sunset}
                />
            </View>
        </View>
    );
}

type InfoCardProps = {
    icon: React.ReactNode;
    label: string;
    value: string;
};

function InfoCard({ icon, label, value }: InfoCardProps) {
    return (
        <View className="flex-1 rounded-3xl bg-black/20 p-4">
            <View className="mb-3">{icon}</View>

            <Text className="text-xs font-medium uppercase tracking-wider text-white/60">
                {label}
            </Text>

            <Text className="mt-1 text-base font-bold text-white">
                {value}
            </Text>
        </View>
    );
}