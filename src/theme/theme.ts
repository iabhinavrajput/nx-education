interface Spacing {
    space_2: number;
    space_4: number;
    space_8: number;
    space_10: number;
    space_12: number;
    space_15: number;
    space_16: number;
    space_18: number;
    space_20: number;
    space_24: number;
    space_28: number;
    space_32: number;
    space_36: number;
}

export const SPACING: Spacing = {
    space_2: 2,
    space_4: 4,
    space_8: 8,
    space_10: 10,
    space_12: 12,
    space_15: 15,
    space_16: 16,
    space_18: 18,
    space_20: 20,
    space_24: 24,
    space_28: 28,
    space_32: 32,
    space_36: 36,
};

interface Color {
    Black: string;
    BlackRGB10: string;
    Orange: string;
    OrangeRGBA0: string;
    Grey: string;
    DarkGrey: string;
    Yellow: string;
    White: string;
    WhiteRGBA75: string;
    WhiteRGBA50: string;
    WhiteRGBA32: string;
    WhiteRGBA15: string;
    PRIMARY: string
}

export const COLORS: Color = {
    Black: '#000000',
    BlackRGB10: 'rgba(0,0,0,0.1)',
    Orange: '#FF5524',
    OrangeRGBA0: 'rgba(255,85,36,0)',
    Grey: '#333333',
    DarkGrey: '#0b0b0b',
    Yellow: '#E1CD17',
    White: '#FFFFFF',
    WhiteRGBA75: 'rgba(255,255,255,0.75)',
    WhiteRGBA50: 'rgba(255,255,255,0.50)',
    WhiteRGBA32: 'rgba(255,255,255,0.32)',
    WhiteRGBA15: 'rgba(255,255,255,0.15)',
    PRIMARY: "#b82d63"
};



interface ThemeColors {
    primary: string;
    accent: string;
    background: string;
    card: string;
    textPrimary: string;
    textSecondary: string;
    buttonBackground: string;
    buttonText: string;
    gradientPrimary: string;
    gradientAlt: string;
}

interface FontFamily {
    poppins_black: string;
    poppins_bold: string;
    poppins_extrabold: string;
    poppins_extralight: string;
    poppins_light: string;
    poppins_medium: string;
    poppins_regular: string;
    poppins_semibold: string;
    poppins_thin: string;
}

export const FONTFAMILY: FontFamily = {
    poppins_black: 'Poppins-Black',
    poppins_bold: 'Poppins-Bold',
    poppins_extrabold: 'Poppins-ExtraBold',
    poppins_extralight: 'Poppins-ExtraLight',
    poppins_light: 'Poppins-Light',
    poppins_medium: 'Poppins-Medium',
    poppins_regular: 'Poppins-Regular',
    poppins_semibold: 'Poppins-SemiBold',
    poppins_thin: 'Poppins-Thin',
};

interface FontSize {
    size_8: number;
    size_10: number;
    size_12: number;
    size_14: number;
    size_16: number;
    size_18: number;
    size_20: number;
    size_24: number;
    size_30: number;
}

export const FONTSIZE: FontSize = {
    size_8: 8,
    size_10: 10,
    size_12: 12,
    size_14: 14,
    size_16: 16,
    size_18: 18,
    size_20: 20,
    size_24: 24,
    size_30: 30,
};

interface BorderRadius {
    radius_4: number;
    radius_8: number;
    radius_10: number;
    radius_15: number;
    radius_20: number;
    radius_25: number;
}

export const BORDERRADIUS: BorderRadius = {
    radius_4: 4,
    radius_8: 8,
    radius_10: 10,
    radius_15: 15,
    radius_20: 20,
    radius_25: 25,
};




export const LightTheme = {
    background: '#FFFFFF',

    text: '#000000',
    primary: '#fcc201',
};

export const DarkTheme = {
    background: '#0b0b0b',
    text: '#FFFFFF',
    primary: '#E1CD17',
};





export const LIGHT_COLORS: ThemeColors = {
    primary: '#A52A57', // Maroon from logo
    accent: '#F0597A', // Soft Rose Tint
    background: '#FFFFFF',
    card: '#333333',
    textPrimary: '#1E1E1E',
    textSecondary: '#666666',
    buttonBackground: '#982F53',
    buttonText: '#FFFFFF',
    gradientPrimary: 'linear-gradient(118deg, #982F53, #F0597A)',
    gradientAlt: 'linear-gradient(120deg, #982F53, #FF99A0)',

};

export const DARK_COLORS: ThemeColors = {
    primary: '#F0597A', // Soft Rose
    accent: '#982F53', // Deep Maroon
    background: '#121212',
    card: '#333333',
    textPrimary: '#FFFFFF',
    textSecondary: '#CCCCCC',
    buttonBackground: '#F0597A',
    buttonText: '#FFFFFF',
    gradientPrimary: 'linear-gradient(135deg, #F0597A, #982F53)',
    gradientAlt: 'linear-gradient(135deg, #FF99A0, #982F53)',
};