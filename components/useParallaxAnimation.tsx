import { useTransform, useSpring, MotionValue } from 'framer-motion';
import { useEffect } from 'react';

interface ParallaxAnimationConfig {
    popYRange: [number, number];
    popYValues: [number, number];
    exitYRange: [number, number];
    exitYValues: [number, number];
    exitScaleRange?: [number, number];
    exitScaleValues?: [number, number];
    exitXRange?: [number, number];
    exitXValues?: [number, number];
    baseX?: number;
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
        baseX: baseXOverride
    } = config;

    const baseX = baseXOverride ?? 0;

    const popY = useTransform(scrollY, popYRange, popYValues);
    const exitY = useTransform(scrollY, exitYRange, exitYValues);
    const exitScale = (exitScaleRange && exitScaleValues)
        ? useTransform(scrollY, exitScaleRange, exitScaleValues)
        : useTransform(scrollY, [0, 1], [1, 1]);
    const exitX = (exitXRange && exitXValues)
        ? useTransform(scrollY, exitXRange, exitXValues)
        : useTransform(scrollY, [0, 1], [0, 0]);

    const combinedY = useTransform(scrollY, () => popY.get() + exitY.get());
    const combinedX = useTransform(scrollY, () => baseX + exitX.get());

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
