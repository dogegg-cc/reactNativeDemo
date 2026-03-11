import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  ImageSourcePropType,
  StyleProp,
  Image,
  ImageResizeMode,
} from 'react-native';
import FastImage, {
  FastImageProps,
  ImageStyle,
} from '@d11/react-native-fast-image';

interface LazyImageProps extends Omit<FastImageProps, 'source'> {
  source: string | undefined | null;
  placeholder?: ImageSourcePropType;
  containerStyle?: StyleProp<ImageStyle>;
}

const DEFAULT_PLACEHOLDER = require('../../../../assets/image_placeholder.png');

const LazyImage: React.FC<LazyImageProps> = ({
  source,
  placeholder = DEFAULT_PLACEHOLDER,
  style,
  resizeMode = FastImage.resizeMode.cover,
  ...props
}) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  // 如果 source 为空，直接显示占位图
  if (!source) {
    return (
      <View style={[styles.container, style]}>
        <Image
          source={placeholder}
          style={[StyleSheet.absoluteFill, styles.fill]}
          resizeMode={resizeMode as ImageResizeMode}
        />
      </View>
    );
  }


  return (
    <View style={[styles.container, style]}>
      <FastImage
        {...props}
        source={{ uri: source }}
        style={[StyleSheet.absoluteFill, styles.fill]}
        resizeMode={resizeMode}
        onLoadStart={() => {
          setIsLoaded(false);
          setHasError(false);
        }}
        onLoad={() => {
          setIsLoaded(true);
        }}
        onError={() => {
          setHasError(true);
          setIsLoaded(true);
        }}
      />
      {(!isLoaded || hasError) && (
        <Image
          source={placeholder}
          style={[StyleSheet.absoluteFill, styles.fill]}
          resizeMode={resizeMode as ImageResizeMode}
        />
      )}
    </View>
  );
};



const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
    backgroundColor: '#f0f0f0',
  },
  fill: {
    width: '100%',
    height: '100%',
  },
});


export default React.memo(LazyImage);
