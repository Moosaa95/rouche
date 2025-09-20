import { Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');


const GUIDELINE_WIDTH = 375;
const GUIDELINE_HEIGHT = 812;

export const scale = (size: number, factor: number = 1.02): number =>
    (width / GUIDELINE_WIDTH / factor) * size;


export const scaleHeight = (size: number): number =>
    (height / GUIDELINE_HEIGHT) * size;

export const moderateScale = (size: number, factor: number = 0.5): number =>
    size + (scale(size) - size) * factor;


export const screenData = {
    width,
    height,
    isSmallDevice: width < 375,
    isMediumDevice: width >= 375 && width < 414,
    isLargeDevice: width >= 414,
};


export const responsiveFontSize = (size: number): number => {
    if (screenData.isSmallDevice) {
        return moderateScale(size, 0.3);
    } else if (screenData.isLargeDevice) {
        return moderateScale(size, 0.7);
    }
    return moderateScale(size);
};

