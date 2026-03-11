import {
  View,
  FlatList,
  StyleSheet,
  Text,
  ListRenderItem,
  RefreshControl,
  ActivityIndicator,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
import React, { useEffect, useState, useCallback } from 'react';
import Swiper from 'react-native-swiper';
import LinearGradient from 'react-native-linear-gradient';
import type { ChannelRoute, NewsModel, ImageModel } from './models/model';
import { http } from '../../commons/utils/httpClient';
import LazyImage from '../../commons/utils/components/LazyImage';
import { tools } from '../../commons/utils/tools';
interface NewsListViewProps {
  channel: ChannelRoute;
}

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const SWIPER_HEIGHT = SCREEN_WIDTH / 1.85;

function NewsListView({ channel }: NewsListViewProps) {
  const [dataList, setDataList] = useState<NewsModel[]>([]);
  const [swiperDataList, setSwiperDataList] = useState<NewsModel[]>([]);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(true);
  const [isLoadMore, setIsLoadMore] = useState<boolean>(false);

  // 整体新闻列表数据请求
  const loadNewsData = useCallback(
    async (isRefresh: boolean, type: string): Promise<NewsModel[]> => {
      const timestamp = Math.floor(new Date().getTime() / 1000);
      const data = await http.ttRequest<NewsModel[]>({
        url: '/stream',
        params: {
          category: type,
          partner: 'toutiao',
          access_token: 'wap',
          timestamp: `${timestamp}`,
          from: 'h5',
          allow_stick: isRefresh ? '1' : '0',
          first_refresh: isRefresh ? '1' : '0',
          allow_force_insert: isRefresh ? '1' : '0',
        },
        headers: {
          Cookie:
            'tt_webid=7613303218035476019;utm_source=torchlight_preview_test',
        },
      });
      return data;
    },
    [],
  );

  // 列表数据根据刷新还是加载更多，添加数据
  const loadNewsList = useCallback(
    async (isRefresh: boolean, type: string) => {
      const data = await loadNewsData(isRefresh, type);
      setIsRefreshing(false);
      setDataList(prev => {
        // 在 setState 内部获取最新的数据进行对比，避免依赖 dataList
        const filteredData = tools.filterDuplicate(prev, data, (a, b) => {
          return a.item_id === b.item_id;
        });
        if (isRefresh) {
          return filteredData;
        } else {
          return [...prev, ...filteredData];
        }
      });
    },
    [loadNewsData],
  );

  // 加载轮播图
  const loadSwiperData = useCallback(async () => {
    const data = await loadNewsData(false, channel.type);
    let list = data
      .filter(item => {
        return item.cover_mode !== 0;
      })
      .map(item => {
        if (item.cover_mode === 2) {
          item.middle_image = tools.getFirst<ImageModel>(item.image_list ?? []);
        }
        return item;
      })
      .slice(0, 5);
    setSwiperDataList(list);
  }, [loadNewsData, channel.type]);

  // 下拉刷新
  const refreshData = useCallback(async () => {
    await Promise.all([loadNewsList(true, channel.type), loadSwiperData()]);
  }, [loadNewsList, loadSwiperData, channel.type]);

  // 加载更多
  const loadMoreData = useCallback(async () => {
    await loadNewsList(false, channel.type);
    setIsLoadMore(false);
  }, [loadNewsList, channel.type]);

  useEffect(() => {
    refreshData();
  }, [refreshData]);

  const onRefresh = () => {
    setIsRefreshing(true);
    refreshData();
  };

  const loadMore = () => {
    if (!isLoadMore) {
      setIsLoadMore(true);
      loadMoreData();
    }
  };

  // 元信息渲染
  const renderMeta = (item: NewsModel, isSwiper: boolean = false) => {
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
  const renderLargeImage = (item: NewsModel) => (
    <View style={styles.card}>
      <LazyImage source={item.middle_image?.url} style={styles.largeImage} />
      <Text style={styles.title} numberOfLines={2}>
        {item.title}
      </Text>
      {renderMeta(item)}
    </View>
  );

  // 2: 三图模式
  const renderThreeImages = (item: NewsModel) => (
    <View style={styles.card}>
      <Text style={styles.title} numberOfLines={2}>
        {item.title}
      </Text>
      <View style={styles.threeImageContainer}>
        {item.image_list?.slice(0, 3).map((img, index) => (
          <LazyImage key={index} source={img.url} style={styles.smallImage} />
        ))}
      </View>
      {renderMeta(item)}
    </View>
  );

  // 3: 右小图模式
  const renderRightSmallImage = (item: NewsModel) => (
    <View style={[styles.card, styles.rowCard]}>
      <View style={styles.textContainer}>
        <Text style={styles.title} numberOfLines={2}>
          {item.title}
        </Text>
        {renderMeta(item)}
      </View>
      <LazyImage
        source={item.middle_image?.url}
        style={styles.rightSmallImage}
      />
    </View>
  );

  // 0: 无图模式
  const renderNoImage = (item: NewsModel) => (
    <View style={styles.card}>
      <Text style={styles.title} numberOfLines={2}>
        {item.title}
      </Text>
      {item.abstract && (
        <Text style={styles.abstract} numberOfLines={2}>
          {item.abstract}
        </Text>
      )}
      {renderMeta(item)}
    </View>
  );

  const renderItem: ListRenderItem<NewsModel> = ({ item }) => {
    switch (item.cover_mode) {
      case 1:
        return renderLargeImage(item);
      case 2:
        return renderThreeImages(item);
      case 3:
        return renderRightSmallImage(item);
      default:
        return renderNoImage(item);
    }
  };

  const renderHeader = () => {
    if (swiperDataList.length === 0) return null;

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
          {swiperDataList.map(item => (
            <TouchableOpacity
              key={item.item_id}
              activeOpacity={0.9}
              style={styles.swiperSlide}
              onPress={() => {
                /* 预留跳转详情页逻辑 */
              }}
            >
              <LazyImage
                source={item.middle_image?.url}
                style={styles.swiperImage}
              />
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
                {renderMeta(item, true)}
              </View>
            </TouchableOpacity>
          ))}
        </Swiper>
      </View>
    );
  };

  const renderFooter = () => {
    if (!isLoadMore || isRefreshing) return <View style={styles.footerInner} />;
    return (
      <View style={styles.footerContainer}>
        <ActivityIndicator size="small" color="#FF6B6B" />
        <Text style={styles.footerText}>正在加载更多...</Text>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={dataList}
        renderItem={renderItem}
        keyExtractor={item => item.item_id + ''}
        ListHeaderComponent={renderHeader}
        ListFooterComponent={renderFooter}
        refreshControl={
          <RefreshControl refreshing={isRefreshing} onRefresh={onRefresh} />
        }
        contentContainerStyle={styles.listContent}
        onEndReachedThreshold={0.2}
        onEndReached={loadMore}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  listContent: {
    paddingBottom: 20,
  },
  card: {
    backgroundColor: '#ffffff',
    marginHorizontal: 16,
    marginTop: 12,
    padding: 16,
    borderRadius: 12,
    // 阴影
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
    fontWeight: 'medium',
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
    fontWeight: 'medium',
    lineHeight: 28,
  },
  swiperDotStyle: {
    width: 6,
    height: 6,
  },
  paginationStyle: {
    bottom: 10,
  },
  footerContainer: {
    paddingVertical: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  footerInner: {
    height: 15,
  },
  footerText: {
    fontSize: 12,
    color: '#9ca3af',
    marginLeft: 8,
  },
});

const HomeNewsListView = React.memo(NewsListView);
HomeNewsListView.displayName = 'HomeNewsListView';
export default HomeNewsListView;
