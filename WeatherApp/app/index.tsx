import { useState } from "react";
import {
    ImageBackground,
    KeyboardAvoidingView,
    Platform,
    Pressable,
    ScrollView,
    Text,
    TextInput,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Search, MapPin } from "lucide-react-native";
import { StatusBar } from "expo-status-bar";

import WeatherDetails from "../components/WeatherDetails";
import type { WeatherDetailsType } from "../types/Weather";

export const HomeScreen = () => {
    const [inputCity, setInputCity] = useState("");
    const [city, setCity] = useState("");
    const [details, setDetails] = useState<WeatherDetailsType | null>(null);

    const handleCitySearch = () => {
        const trimmedCity = inputCity.trim();

        if (!trimmedCity) {
            setCity("");
            setDetails(null);
            return;
        }

        setCity(trimmedCity);
        setInputCity("");
    };

    return (
        <ImageBackground
            source={require("../assets/weather-image.jpg")}
            resizeMode="contain"
            blurRadius={details ? 2 : 0}
            className="flex-1"
        >
            <StatusBar style="light" />

            <View className="absolute inset-0 bg-black/45" />

            <SafeAreaView edges={["top", "bottom"]} className="flex-1">
                <KeyboardAvoidingView
                    behavior={Platform.OS === "ios" ? "padding" : "height"}
                    className="flex-1"
                >
                    <ScrollView
                        className="flex-1"
                        contentContainerClassName="px-5 pb-8 pt-4"
                        showsVerticalScrollIndicator={false}
                        keyboardShouldPersistTaps="handled"
                    >
                        <View className="mb-8">
                            <Text className="text-3xl font-bold text-white">
                                Weather
                            </Text>

                            <Text className="mt-1 text-base text-white/80">
                                Search any city to see current weather
                            </Text>
                        </View>

                        <View className="rounded-3xl bg-white/15 p-4">
                            <View className="flex-row items-center rounded-2xl bg-white px-4 py-1">
                                <Search size={22} color="#475569" />

                                <TextInput
                                    value={inputCity}
                                    onChangeText={setInputCity}
                                    placeholder="Enter city name"
                                    placeholderTextColor="#94a3b8"
                                    returnKeyType="search"
                                    onSubmitEditing={handleCitySearch}
                                    className="ml-3 flex-1 text-base text-slate-900"
                                />
                            </View>

                            <Pressable
                                onPress={handleCitySearch}
                                className="mt-3 rounded-2xl bg-sky-500 py-4 active:bg-sky-600"
                            >
                                <Text className="text-center text-base font-bold text-white">
                                    Search Weather
                                </Text>
                            </Pressable>
                        </View>

                        {!city && !details ? (
                            <View className="mt-10 items-center rounded-3xl bg-black/25 p-5">
                                <MapPin size={42} color="white" />

                                <Text className="mt-4 text-center text-xl font-bold text-white">
                                    Find City Weather
                                </Text>

                                <Text className="mt-2 text-center text-sm leading-6 text-white/75">
                                    Type a city name above and get temperature,
                                    humidity, wind speed, sunrise and sunset.
                                </Text>
                            </View>
                        ) : null}

                        {city ? (
                            <WeatherDetails
                                city={city}
                                setCity={setCity}
                                details={details}
                                setDetails={setDetails}
                            />
                        ) : null}
                    </ScrollView>
                </KeyboardAvoidingView>
            </SafeAreaView>
        </ImageBackground>
    );
}
