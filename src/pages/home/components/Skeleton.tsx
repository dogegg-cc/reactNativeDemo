import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated, Easing } from 'react-native';

const SkeletonBlock = ({ style }: { style?: any }) => {
  const opacity = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 0.7,
          duration: 800,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0.3,
          duration: 800,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
      ]),
    );
    animation.start();
    return () => animation.stop();
  }, [opacity]);

  return <Animated.View style={[styles.grayBlock, style, { opacity }]} />;
};

const LargeImageSkeleton = () => (
  <View style={styles.card}>
    <SkeletonBlock style={styles.largeImage} />
    <SkeletonBlock style={styles.titleLine} />
    <SkeletonBlock style={[styles.titleLine, styles.width60]} />
    <View style={styles.metaRow}>
      <SkeletonBlock style={styles.metaBlock} />
      <SkeletonBlock style={styles.metaBlock} />
    </View>
  </View>
);

const ThreeImageSkeleton = () => (
  <View style={styles.card}>
    <SkeletonBlock style={styles.titleLine} />
    <View style={styles.threeImageContainer}>
      <SkeletonBlock style={styles.smallImage} />
      <SkeletonBlock style={styles.smallImage} />
      <SkeletonBlock style={styles.smallImage} />
    </View>
    <View style={styles.metaRow}>
      <SkeletonBlock style={styles.metaBlock} />
      <SkeletonBlock style={styles.metaBlock} />
    </View>
  </View>
);

const RightSmallImageSkeleton = () => (
  <View style={[styles.card, styles.rowCard]}>
    <View style={styles.textContainer}>
      <SkeletonBlock style={styles.titleLine} />
      <SkeletonBlock style={[styles.titleLine, styles.width40]} />
      <View style={styles.metaRow}>
        <SkeletonBlock style={styles.metaBlock} />
      </View>
    </View>
    <SkeletonBlock style={styles.rightSmallImage} />
  </View>
);

export const NewsListSkeleton = () => {
  return (
    <View style={styles.container}>
      <LargeImageSkeleton />
      <RightSmallImageSkeleton />
      <ThreeImageSkeleton />
      <RightSmallImageSkeleton />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  card: {
    backgroundColor: '#ffffff',
    marginHorizontal: 16,
    marginTop: 12,
    padding: 16,
    borderRadius: 12,
  },
  rowCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  textContainer: {
    flex: 1,
    marginRight: 12,
  },
  grayBlock: {
    backgroundColor: '#E5E7EB',
    borderRadius: 4,
  },
  largeImage: {
    width: '100%',
    aspectRatio: 1.6,
    borderRadius: 12,
    marginBottom: 12,
  },
  titleLine: {
    height: 16,
    width: '90%',
    marginBottom: 8,
  },
  width60: {
    width: '60%',
  },
  width40: {
    width: '40%',
  },
  threeImageContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 10,
  },
  smallImage: {
    width: '32%',
    aspectRatio: 1,
    borderRadius: 12,
  },
  rightSmallImage: {
    width: 96,
    height: 96,
    borderRadius: 12,
  },
  metaRow: {
    flexDirection: 'row',
    marginTop: 8,
  },
  metaBlock: {
    height: 12,
    width: 60,
    marginRight: 10,
  },
});

