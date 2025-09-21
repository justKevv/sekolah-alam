import { useTransform, useSpring, MotionValue } from 'framer-motion';
import { useEffect } from 'react';

interface ParallaxAnimationConfig {
    popYRange: [number, number];
    popYValues: [number, number];
    exitYRange: [number, number];
    exitYValues: [number, number];
    exitScaleRange: [number, number];
    exitScaleValues: [number, number];
    exitXRange: [number, number];
    exitXValues: [number, number];
    baseX: number;
    springConfigOverride?: {
        damping?: number;
        stiffness?: number;
        mass?: number;
        restSpeed?: number;
        restDelta?: number;
    };
}

const useParallaxAnimation = (scrollY: MotionValue<number>, config: ParallaxAnimationConfig) => {
    const {
        popYRange, popYValues,
        exitYRange, exitYValues,
        exitScaleRange, exitScaleValues,
        exitXRange, exitXValues,
        baseX
    } = config;

    const popY = useTransform(scrollY, popYRange, popYValues);
    const exitY = useTransform(scrollY, exitYRange, exitYValues);
    const exitScale = useTransform(scrollY, exitScaleRange, exitScaleValues);
    const exitX = useTransform(scrollY, exitXRange, exitXValues);

    const combinedY = useTransform(scrollY, (value) => popY.get() + exitY.get());
    const combinedX = useTransform(scrollY, (value) => baseX + exitX.get());

    const springConfig = {
        damping: 30,
        stiffness: 200,
        mass: 0.5,
        ...(config.springConfigOverride || {})
    };
    const springY = useSpring(combinedY.get(), springConfig);
    const springX = useSpring(combinedX.get(), springConfig);

    useEffect(() => {
        const unsubscribeY = combinedY.onChange(v => springY.set(v));
        const unsubscribeX = combinedX.onChange(v => springX.set(v));

        return () => {
            unsubscribeY();
            unsubscribeX();
        };
    }, [combinedY, combinedX, springY, springX]);

    return { springY, springX, exitScale };
};

export default useParallaxAnimation;
