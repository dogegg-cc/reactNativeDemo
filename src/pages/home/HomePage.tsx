import { Image, StyleSheet, View, useWindowDimensions } from 'react-native'
import React, { useCallback, useEffect, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { http } from '../../commons/utils/httpClient';
import type { HomeChannelData, ChannelItem ,ChannelRoute} from './models/model';
import HomeNewsListView from './HomeNewsListView';
import { TabBar, TabView, SceneRendererProps, NavigationState} from 'react-native-tab-view';

export default function HomePage() {

  const layout = useWindowDimensions();

  const [channelList, setChannelList] = useState<ChannelRoute[]>([])
  const [index, setIndex] = useState<number>(0)

  const getChannelList = async () => {
    const res = await http.request<HomeChannelData>({url: '/news/getHomeChannelItem'})
    setChannelList(res.channelList.map((item: ChannelItem) => ({
      key: item.title + item.type,
      title: item.title,
      type: item.type
    })))
  }

  const navigation = useNavigation();
  //配置头部
  useEffect(() => {
    navigation.setOptions({
      title: '首页',
      headerShown: false,
    });
  }, [navigation]);

  // 网络请求
  useEffect(()=> {
    getChannelList()
  },[])

  const navHeaderView = () => {
    return (
      <View style={styles.navHeaderView}>
        <Image source={require('../../../assets/home_nav_logo.png')} style={styles.navHeaderLogo}/>
        <Image source={require('../../../assets/home_nav_search.png')} style={styles.navHeaderSearch}/>
      </View>
    )
  }

  const renderScene = useCallback(({ route }: { route: ChannelRoute }) => {
      return <HomeNewsListView channel={route} />;
    }, []);

  const renderTabBar = (
    props: SceneRendererProps & { navigationState: NavigationState<ChannelRoute> }
  ) => {
    return (
      <TabBar {...props}
      scrollEnabled={true}
      tabStyle={styles.tabStyle}
      contentContainerStyle={styles.contentContainerStyle}
      style = {styles.tabBar}
      activeColor="#FF6B6B"
      inactiveColor="#4B5563"
      indicatorStyle={styles.indicatorStyle} 
      />
    )
  }

  const channelTab = () => {
    return (
      <TabView 
        navigationState={{ index, routes: channelList }}
        renderScene={renderScene}
        onIndexChange={setIndex}
        initialLayout={{ width: layout.width}} 
        lazy
        renderTabBar={renderTabBar}
        commonOptions={
          {
            labelStyle: styles.labelStyle
          }
        }
        animationEnabled = {false}
        style = {styles.tabViewStyle}
      />
    )
  }

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      {navHeaderView()}
      {channelList.length > 0 && channelTab()}
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff'
  },
  navHeaderView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 0,
  },
  navHeaderLogo: {
    width: 76,
    height: 30,
  },
  navHeaderSearch: {
    width: 14,
    height: 14,
  },
  tabBar: {
    backgroundColor: '#ffffff',
    height: 38
  },
  tabStyle:{
    width: 'auto',
    minWidth: 50,
  },
  contentContainerStyle: {
    paddingHorizontal: 10
  },
  indicatorStyle: {
    backgroundColor: '#FF6B6B'
  },
  labelStyle: {
    fontSize: 14,
    fontWeight: 'medium'
  },
  tabViewStyle: {
    flex: 1
  }
});