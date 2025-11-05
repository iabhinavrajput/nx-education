// CustomTabBar.tsx
import React from 'react';
import {View, StyleSheet, Dimensions} from 'react-native';
import Svg, {Path} from 'react-native-svg';

const {width} = Dimensions.get('window');

const CustomTabBar = () => {
  const height = 75;

  const getPath = () => {
    const centerWidth = 80;
    const curveHeight = 40;
    const sideWidth = (width - centerWidth) / 2;

    return `
      M0,0
      H${sideWidth}
      C${sideWidth + 10},0 ${sideWidth + 10},${-curveHeight} ${
      sideWidth + centerWidth / 2
    },${-curveHeight}
      C${sideWidth + centerWidth - 10},${-curveHeight} ${
      sideWidth + centerWidth - 10
    },0 ${sideWidth + centerWidth},0
      H${width}
      V${height}
      H0
      Z
    `;
  };

  return (
    <View style={styles.container}>
      <Svg width={width} height={height} style={StyleSheet.absoluteFill}>
        <Path d={getPath()} fill="#ffffff" />
      </Svg>
    </View>
  );
};

export default CustomTabBar;

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    width,
    height: 75,
    backgroundColor: 'transparent',
  },
});
