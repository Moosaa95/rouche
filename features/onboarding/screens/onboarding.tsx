import React, { useEffect, useRef, useState } from "react";
import { View, FlatList, Image, TouchableOpacity, StyleSheet, Dimensions } from "react-native";
import { useRouter } from "expo-router";
import { AntDesign } from "@expo/vector-icons";
import Svg, { Circle } from "react-native-svg";


import RoucheImages from "@/assets/images";
import { moderateScale, scale, scaleHeight } from "@/theme/scaling";
import { BodyText, Heading2, Heading5 } from "@/components/ui/typography";
import { theme } from "@/theme";
import { Spacer } from "@/components/spacer";

const { width } = Dimensions.get("window");

const CIRCLE_SIZE = scale(70);
const STROKE_WIDTH = 4;
const RADIUS = (CIRCLE_SIZE - STROKE_WIDTH) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;


// Onboarding slides data
const slides = [
    {
        id: "1",
        title: "Popular Places Near You",
        description: "See the best your city has to offer from local food spots to buzzing markets and attractions. Get there using the most affordable routes, all within a few taps.",
        image: RoucheImages.onboarding.step1,
    },
    {
        id: "2",
        title: "Your smarter way to navigate your City!",
        description: "Discover the cheapest and fastest routes whether you are walking, riding, or hopping on public transport.",
        image: RoucheImages.onboarding.step2,
    },
    {
        id: "3",
        title: "AI-powered support, at your fingertips",
        description: "Tell Rouche AI where you’re headed, and our AI will break down the cheapest fare options in your city. Move smart, spend less.",
        image: RoucheImages.onboarding.step3,
    },
    {
        id: "4",
        title: "Plan trips, save time, and money",
        description: "Schedule your journeys in advance and know exactly what to expect. Compare route options, travel times, and costs so you can move with confidence every time.",
        image: RoucheImages.onboarding.step4,
    },
    {
        id: "5",
        title: "Ready to Move?",
        description: "Create an account to start exploring routes around you.",
        image: RoucheImages.onboarding.step5,
    },
];

export default function Onboarding() {
    const router = useRouter();
    const flatListRef = useRef<FlatList>(null);
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        //auto skip
        const checkOnboarding = async () => {
            // const seen = await AsyncStorage.getItem('onboardingSeen');
            const seen = null;
            if (seen) {
                router.replace("/auth/login");
            }
        };
        checkOnboarding();
    }, []);

    const handleNext = () => {
        if (currentIndex < slides.length - 1) {
            flatListRef.current?.scrollToIndex({ index: currentIndex + 1 });
        } else {
            // await AsyncStorage.setItem('hasSeenOnboarding', 'true');
            router.replace("/auth/login");
        }
    };

    const handleSkip = () => {
        flatListRef.current?.scrollToIndex({ index: slides.length - 1 });
    };

    const onViewableItemsChanged = useRef(({ viewableItems }: any) => {
        if (viewableItems.length > 0) {
            setCurrentIndex(viewableItems[0].index);
        }
    }).current;

    return (
        <View style={styles.container}>
            {/* <View> */}
            {/* Skip button */}
            {currentIndex < slides.length - 1 && (
                <TouchableOpacity style={styles.skipButton} onPress={handleSkip}>
                    <BodyText>Skip</BodyText>
                </TouchableOpacity>
            )}

            {/* FlatList for onboarding slides */}
            <FlatList
                ref={flatListRef}
                data={slides}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <View style={[styles.slide, { width }]}>
                        <Image source={item.image} style={styles.image} resizeMode="contain" />
                        <Heading2 style={styles.title}>{item.title}</Heading2>
                        <Heading5 style={styles.description}>{item.description}</Heading5>
                    </View>
                )}
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                onViewableItemsChanged={onViewableItemsChanged}
                viewabilityConfig={{ viewAreaCoveragePercentThreshold: 50 }}
            />
            {/* </View> */}

            {/* Circular progress button */}
            <View style={styles.footer}>
                <Svg width={CIRCLE_SIZE} height={CIRCLE_SIZE}>
                    <Circle
                        stroke="#E5E5E5"
                        fill="none"
                        cx={CIRCLE_SIZE / 2}
                        cy={CIRCLE_SIZE / 2}
                        r={RADIUS}
                        strokeWidth={STROKE_WIDTH}
                    />
                    <Circle
                        stroke={theme.colors.semantic.success}
                        fill="none"
                        cx={CIRCLE_SIZE / 2}
                        cy={CIRCLE_SIZE / 2}
                        r={RADIUS}
                        strokeWidth={STROKE_WIDTH}
                        strokeDasharray={`${CIRCUMFERENCE} ${CIRCUMFERENCE}`}
                        strokeDashoffset={
                            CIRCUMFERENCE - (CIRCUMFERENCE * (currentIndex + 1)) / slides.length
                        }
                        strokeLinecap="round"
                    />
                </Svg>

                <TouchableOpacity
                    style={[
                        styles.circularButton,
                        currentIndex === slides.length - 1 && styles.finalButton,
                        { position: "absolute" }]}
                    onPress={handleNext}
                >
                    {currentIndex === slides.length - 1 ? (
                        <BodyText color="inverse" style={styles.finalButtonText}>Go</BodyText>
                    ) : (
                        <AntDesign name="arrowright" size={24} color="white" />
                    )}
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background.primary,
    },

    skipButton: {
        position: "absolute",
        top: scaleHeight(50),
        right: scale(20),
        zIndex: 1,
    },
    slide: {
        alignItems: "center",
        justifyContent: "center",
        paddingHorizontal: scale(20),
    },
    image: {
        width: scale(336.39),
        height: scaleHeight(265.64),
        marginBottom: scaleHeight(20),
    },
    title: {
        fontSize: moderateScale(22),
        fontWeight: "700",
        textAlign: "center",
        marginBottom: scaleHeight(10),
        color: "#111",
    },
    description: {
        fontSize: moderateScale(16),
        textAlign: "center",
    },
    footer: {
        position: "absolute",
        bottom: scaleHeight(40),
        width: "100%",
        alignItems: "center",
        justifyContent: "center"
    },
    circularButton: {
        width: scale(60),
        height: scaleHeight(60),
        borderRadius: moderateScale(30),
        backgroundColor: theme.colors.semantic.success,
        alignItems: "center",
        justifyContent: "center",
    },
    finalButton: {
        // width: scale(90), // larger for emphasis
        // height: scaleHeight(90),
        // borderRadius: moderateScale(45),
        // backgroundColor: theme.colors.semantic.success,
    },
    finalButtonText: {
        color: "white",
        fontSize: moderateScale(18),
        fontWeight: "700",
    },
});
