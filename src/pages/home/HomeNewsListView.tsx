import {
  View,
  FlatList,
  StyleSheet,
  Text,
  ListRenderItem,
  RefreshControl,
  ActivityIndicator,
} from 'react-native';
import React, { useEffect, useState, useCallback } from 'react';
import type { ChannelRoute, NewsModel, ImageModel } from './models/model';

import { http } from '../../commons/utils/httpClient';
import { tools } from '../../commons/utils/tools';
import { NewsItemCell, SwiperHeader } from './components/HomeNewsCells';
import { NewsListSkeleton } from './components/Skeleton';


interface NewsListViewProps {
  channel: ChannelRoute;
}

function NewsListView({ channel }: NewsListViewProps) {
  const [dataList, setDataList] = useState<NewsModel[]>([]);
  const [swiperDataList, setSwiperDataList] = useState<NewsModel[]>([]);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(true);
  const [isLoadMore, setIsLoadMore] = useState<boolean>(false);

  // 整体新闻列表数据请求
  const loadNewsData = useCallback(
    async (isRefresh: boolean): Promise<NewsModel[]> => {
      const timestamp = Math.floor(new Date().getTime() / 1000);
      const data = await http.ttRequest<NewsModel[]>({
        url: '/stream',
        params: {
          category: channel.type,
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
    [channel],
  );

  // 列表数据根据刷新还是加载更多，添加数据
  const loadNewsList = useCallback(
    async (isRefresh: boolean) => {
      const data = await loadNewsData(isRefresh);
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
    const data = await loadNewsData(false);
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
  }, [loadNewsData]);

  // 下拉刷新
  const refreshData = useCallback(async () => {
    setIsRefreshing(true);
    await Promise.all([loadNewsList(true), loadSwiperData()]);
  }, [loadNewsList, loadSwiperData]);

  // 加载更多
  const loadMoreData = useCallback(async () => {
    await loadNewsList(false);
    setIsLoadMore(false);
  }, [loadNewsList]);

  useEffect(() => {
    refreshData();
  }, [refreshData]);

  const onRefresh = () => {
    refreshData();
  };

  const loadMore = () => {
    if (!isLoadMore) {
      setIsLoadMore(true);
      loadMoreData();
    }
  };

  const renderItem: ListRenderItem<NewsModel> = ({ item }) => {
    return <NewsItemCell item={item} />;
  };

  const renderHeader = () => {
    return <SwiperHeader data={swiperDataList} />;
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

  if (dataList.length === 0 && isRefreshing) {
    return <NewsListSkeleton />;
  }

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
