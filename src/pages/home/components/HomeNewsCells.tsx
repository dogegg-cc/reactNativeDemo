import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
import Swiper from 'react-native-swiper';
import LinearGradient from 'react-native-linear-gradient';
import type { NewsModel } from '../models/model';
import LazyImage from '../../../commons/utils/components/LazyImage';
import { useNavigation } from '@react-navigation/native';

import { tools } from '../../../commons/utils/tools';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const SWIPER_HEIGHT = SCREEN_WIDTH / 1.85;

interface NewsMetaProps {
  item: NewsModel;
  isSwiper?: boolean;
}

const NewsMeta: React.FC<NewsMetaProps> = ({ item, isSwiper = false }) => {
  const style = isSwiper ? styles.metaSwiperText : styles.metaText;
  return (
    <View style={styles.metaContainer}>
      <Text style={style}>{item.source}</Text>
      <Text style={style}> • </Text>
      <Text style={style}>{tools.formatTime(item.publish_time)}</Text>
      {item.article_read_count && (
        <>
          <Text style={style}> • </Text>
          <Text style={style}>
            阅读 {tools.formatCount(item.article_read_count)}
          </Text>
        </>
      )}
    </View>
  );
};


// 1: 大图模式
const LargeImageCell: React.FC<{ item: NewsModel; onPress: (item: NewsModel) => void }> = ({ item, onPress }) => (
  <TouchableOpacity activeOpacity={0.9} style={styles.card} onPress={() => onPress(item)}>
    <LazyImage source={item.middle_image?.url} style={styles.largeImage} />
    <Text style={styles.title} numberOfLines={2}>
      {item.title}
    </Text>
    <NewsMeta item={item} />
  </TouchableOpacity>
);

// 2: 三图模式
const ThreeImagesCell: React.FC<{ item: NewsModel; onPress: (item: NewsModel) => void }> = ({ item, onPress }) => (
  <TouchableOpacity activeOpacity={0.9} style={styles.card} onPress={() => onPress(item)}>
    <Text style={styles.title} numberOfLines={2}>
      {item.title}
    </Text>
    <View style={styles.threeImageContainer}>
      {item.image_list?.slice(0, 3).map((img, index) => (
        <LazyImage key={index} source={img.url} style={styles.smallImage} />
      ))}
    </View>
    <NewsMeta item={item} />
  </TouchableOpacity>
);

// 3: 右小图模式
const RightSmallImageCell: React.FC<{ item: NewsModel; onPress: (item: NewsModel) => void }> = ({ item, onPress }) => (
  <TouchableOpacity activeOpacity={0.9} style={[styles.card, styles.rowCard]} onPress={() => onPress(item)}>
    <View style={styles.textContainer}>
      <Text style={styles.title} numberOfLines={2}>
        {item.title}
      </Text>
      <NewsMeta item={item} />
    </View>
    <LazyImage source={item.middle_image?.url} style={styles.rightSmallImage} />
  </TouchableOpacity>
);

// 0: 无图模式
const NoImageCell: React.FC<{ item: NewsModel; onPress: (item: NewsModel) => void }> = ({ item, onPress }) => (
  <TouchableOpacity activeOpacity={0.9} style={styles.card} onPress={() => onPress(item)}>
    <Text style={styles.title} numberOfLines={2}>
      {item.title}
    </Text>
    {item.abstract && (
      <Text style={styles.abstract} numberOfLines={2}>
        {item.abstract}
      </Text>
    )}
    <NewsMeta item={item} />
  </TouchableOpacity>
);

export const NewsItemCell: React.FC<{ item: NewsModel }> = React.memo(({ item }) => {
  const navigation = useNavigation<any>();
  const onPress = (news: any) => {
    navigation.navigate('Web', { url: news.article_url || '', title: news.title });
  };


  switch (item.cover_mode) {
    case 1:
      return <LargeImageCell item={item} onPress={onPress} />;
    case 2:
      return <ThreeImagesCell item={item} onPress={onPress} />;
    case 3:
      return <RightSmallImageCell item={item} onPress={onPress} />;
    default:
      return <NoImageCell item={item} onPress={onPress} />;
  }
});

interface SwiperHeaderProps {
  data: NewsModel[];
}

export const SwiperHeader: React.FC<SwiperHeaderProps> = React.memo(({ data }) => {
  const navigation = useNavigation<any>();
  if (data.length === 0) return null;

  return (
    <View style={styles.swiperContainer}>
      <Swiper
        autoplay
        height={SWIPER_HEIGHT}
        dotColor="rgba(255,255,255,0.4)"
        activeDotColor="#FFFFFF"
        dotStyle={styles.swiperDotStyle}
        activeDotStyle={styles.swiperDotStyle}
        paginationStyle={styles.paginationStyle}
      >
        {data.map(item => (
          <TouchableOpacity
            key={item.item_id}
            activeOpacity={0.9}
            style={styles.swiperSlide}
            onPress={() => {
                navigation.navigate('Web', {
                  url:
                    (item as any).article_url ||
                    (item as any).display_url ||
                    '',
                  title: item.title,
                });

            }}
          >
            <LazyImage source={item.middle_image?.url} style={styles.swiperImage} />
            <LinearGradient
              colors={[
                'rgba(0,0,0,0.8)',
                'rgba(0,0,0,0.1)',
                'rgba(0,0,0,0.1)',
                'rgba(0,0,0,0.8)',
              ]}
              locations={[0.0, 0.4, 0.6, 1.0]}
              style={StyleSheet.absoluteFill}
            />
            <View style={styles.swiperTitleContainer}>
              <Text style={styles.swiperTitle} numberOfLines={2}>
                {item.title}
              </Text>
              <NewsMeta item={item} isSwiper />
            </View>
          </TouchableOpacity>
        ))}
      </Swiper>
    </View>
  );
});


const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    marginHorizontal: 16,
    marginTop: 12,
    padding: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  rowCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  textContainer: {
    flex: 1,
    marginRight: 12,
    justifyContent: 'space-between',
  },
  title: {
    fontSize: 14,
    fontWeight: '500',
    color: '#000000',
    lineHeight: 24,
    marginBottom: 8,
  },
  abstract: {
    fontSize: 14,
    color: '#4b5563',
    lineHeight: 20,
    marginBottom: 8,
  },
  metaContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  metaText: {
    fontSize: 12,
    color: '#4B5563',
  },
  metaSwiperText: {
    fontSize: 12,
    color: '#FFFFFF',
  },
  largeImage: {
    width: '100%',
    aspectRatio: 1.6,
    borderRadius: 12,
    marginBottom: 10,
  },
  threeImageContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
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
  swiperContainer: {
    width: SCREEN_WIDTH,
    height: SWIPER_HEIGHT,
  },
  swiperSlide: {
    width: SCREEN_WIDTH,
    height: SWIPER_HEIGHT,
  },
  swiperImage: {
    width: SCREEN_WIDTH,
    height: SWIPER_HEIGHT,
  },
  swiperTitleContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    top: 0,
    padding: 16,
    paddingBottom: 32,
    justifyContent: 'space-between',
  },
  swiperTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '500',
    lineHeight: 28,
  },
  swiperDotStyle: {
    width: 6,
    height: 6,
  },
  paginationStyle: {
    bottom: 10,
  },
});
