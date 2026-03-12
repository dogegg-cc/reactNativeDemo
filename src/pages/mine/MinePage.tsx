import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  Animated,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import {
  MOCK_MENUITEM,
  MOCK_MINE_TAB_ITEMS,
  MenuItem,
  MineTabItem,
} from './model';

const { width } = Dimensions.get('window');
const HEADER_MAX_HEIGHT = 200; // 头部初始背景图高度
const AVATAR_SIZE = 80;

export default function MinePage() {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const scrollY = useRef(new Animated.Value(0)).current;

  const [activeTab, setActiveTab] = useState(MOCK_MINE_TAB_ITEMS[0].type);

  useEffect(() => {
    navigation.setOptions({
      headerShown: false,
      statusBarStyle: 'light',
      statusBarTranslucent: true,
      statusBarColor: 'transparent',
    });
  }, [navigation]);

  // 计算头部缩放
  const headerScale = scrollY.interpolate({
    inputRange: [-HEADER_MAX_HEIGHT, 0],
    outputRange: [2, 1],
    extrapolateLeft: 'extend',
    extrapolateRight: 'clamp',
  });

  const headerTranslateY = scrollY.interpolate({
    inputRange: [-HEADER_MAX_HEIGHT, 0],
    outputRange: [HEADER_MAX_HEIGHT / 2, 0],
    extrapolateLeft: 'extend',
    extrapolateRight: 'clamp',
  });

  // 计算头部背景透明度 (与导航栏相反)
  const headerOpacity = scrollY.interpolate({
    inputRange: [0, HEADER_MAX_HEIGHT],
    outputRange: [1, 0],
    extrapolate: 'clamp',
  });

  // 渲染头部 Parallax 背景
  const renderHeaderBackground = () => (
    <Animated.View
      style={[
        styles.headerBgWrapper,
        {
          transform: [{ translateY: headerTranslateY }, { scale: headerScale }],
          opacity: headerOpacity,
        },
      ]}
    >
      <Image
        source={require('../../../assets/mine_nav_bg.png')}
        style={styles.headerBg}
        resizeMode="cover"
      />
      <View style={styles.headerOverlay} />
    </Animated.View>
  );

  // 1. 用户信息 & 统计
  const renderUserProfile = () => (
    <View style={[styles.profileContainer, { marginTop: insets.top + 20 }]}>
      <View style={styles.avatarRow}>
        <View style={styles.avatarWrapper}>
          <Image
            source={require('../../../assets/avatar.png')}
            style={styles.avatar}
          />
        </View>
        <View style={styles.userInfo}>
          <View style={styles.nameRow}>
            <Text style={styles.nickname}>猫吃鱼</Text>
            <View style={styles.verifiedIcon}>
              <Text style={styles.verifiedText}>✓</Text>
            </View>
          </View>
          <View style={styles.statsRow}>
            <Text style={styles.statsItem}>
              <Text style={styles.statsNum}>0</Text> 关注
            </Text>
            <Text style={styles.statsItem}>
              <Text style={styles.statsNum}>7</Text> 粉丝
            </Text>
            <Text style={styles.statsItem}>
              <Text style={styles.statsNum}>11</Text> 获赞
            </Text>
          </View>
          <View style={styles.tagsRow}>
            <Text style={styles.tagText}>IP 属地：辽宁</Text>
            <View style={styles.addTagButton}>
              <Text style={styles.addTagText}>添加年龄、学校标签</Text>
            </View>
          </View>
        </View>
      </View>
    </View>
  );

  // 2. 我的功能
  const renderMyFeatures = () => (
    <View style={styles.sectionContainer}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>我的功能</Text>
        <TouchableOpacity style={styles.allLink}>
          <Text style={styles.allLinkText}>全部</Text>
          <Text style={styles.arrowIcon}>{'>'}</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.menuGrid}>
        {MOCK_MENUITEM.map((item: MenuItem, index: number) => (
          <TouchableOpacity key={index} style={styles.menuItem}>
            <Image
              source={
                item.icon === 'mine_menu_message'
                  ? require('../../../assets/mine_menu_message.png')
                  : item.icon === 'mine_menu_history'
                  ? require('../../../assets/mine_menu_history.png')
                  : item.icon === 'mine_menu_idea'
                  ? require('../../../assets/mine_menu_idea.png')
                  : item.icon === 'mine_menu_playground'
                  ? require('../../../assets/mine_menu_playground.png')
                  : item.icon === 'mine_menu_order'
                  ? require('../../../assets/mine_menu_order.png')
                  : item.icon === 'mine_menu_shopping'
                  ? require('../../../assets/mine_menu_shopping.png')
                  : item.icon === 'mine_menu_benefits'
                  ? require('../../../assets/mine_menu_benefits.png')
                  : require('../../../assets/mine_menu_customer_service.png')
              }
              style={styles.menuIcon}
            />
            <Text style={styles.menuText}>{item.title}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  // 3. 兴趣 Banner
  const renderInterestBanner = () => (
    <View style={styles.bannerContainer}>
      <View style={styles.bannerContent}>
        <View>
          <Text style={styles.bannerTitle}>晒出你的兴趣爱好</Text>
          <Text style={styles.bannerSubTitle}>
            发兴趣笔记 分 3 万元现金奖励
          </Text>
        </View>
        <TouchableOpacity style={styles.goButton}>
          <Text style={styles.goButtonText}>去领取</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  // 4. 内容 Tabs
  const renderTabs = () => (
    <View style={styles.tabsContainer}>
      <View style={styles.tabHeader}>
        {MOCK_MINE_TAB_ITEMS.map((tab: MineTabItem) => (
          <TouchableOpacity
            key={tab.type}
            onPress={() => setActiveTab(tab.type)}
            style={styles.tabItem}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === tab.type && styles.activeTabText,
              ]}
            >
              {tab.title}
            </Text>
            {activeTab === tab.type && <View style={styles.activeIndicator} />}
          </TouchableOpacity>
        ))}
      </View>
      <View style={styles.filterRow}>
        <View style={styles.filterCapsule}>
          <Text style={styles.filterActiveText}>全部</Text>
        </View>
        <Text style={styles.filterInactiveText}>视频</Text>
        <View style={styles.searchIconWrapper}>
          <View style={styles.searchIconDot} />
          <View style={styles.searchIconLine} />
        </View>
      </View>
    </View>
  );

  // 列表头部综合渲染
  const HeaderComponent = (
    <View style={styles.listHeader}>
      {renderUserProfile()}
      <View style={styles.mainContentCard}>
        {renderMyFeatures()}
        {renderInterestBanner()}
        {renderTabs()}
      </View>
    </View>
  );

  // 空状态
  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <Image
        source={require('../../../assets/empty_icon.png')}
        style={styles.emptyIcon}
      />
      <Text style={styles.emptyText}>还没有作品，快去发布吧</Text>
    </View>
  );

  // 计算导航栏透明度
  const navBarOpacity = scrollY.interpolate({
    inputRange: [0, HEADER_MAX_HEIGHT],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  });

  // 渲染悬浮导航栏
  const renderNavigationBar = () => (
    <Animated.View
      style={[
        styles.navBarContainer,
        { paddingTop: insets.top, opacity: navBarOpacity },
      ]}
    >
      <LinearGradient
        colors={['#3d85f5', '#5a9fff']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={StyleSheet.absoluteFill}
      />
      <View style={styles.navBarContent}>
        <Text style={styles.navBarTitle}>猫吃鱼</Text>
      </View>
    </Animated.View>
  );

  return (
    <View style={styles.container}>
      {renderHeaderBackground()}
      <Animated.FlatList
        data={[]}
        renderItem={null}
        ListHeaderComponent={HeaderComponent}
        ListEmptyComponent={renderEmpty}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: true },
        )}
        keyExtractor={(_, index) => index.toString()}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      />
      {renderNavigationBar()}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  headerBgWrapper: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: HEADER_MAX_HEIGHT + 100, // 多预留一些空间
    alignItems: 'center',
    overflow: 'hidden',
  },
  headerBg: {
    width: '100%',
    height: '100%',
  },
  headerOverlay: {
    backgroundColor: 'rgba(0,0,0,0.1)',
  },
  scrollContent: {
    // 设置一个最小内容高度，确保可以滑动
    minHeight: Dimensions.get('window').height,
  },
  listHeader: {
    // 让出头部位置
  },
  profileContainer: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  avatarRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarWrapper: {
    width: AVATAR_SIZE,
    height: AVATAR_SIZE,
    borderRadius: AVATAR_SIZE / 2,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.5)',
    overflow: 'hidden',
  },
  avatar: {
    width: '100%',
    height: '100%',
  },
  userInfo: {
    marginLeft: 15,
    flex: 1,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  nickname: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
  verifiedIcon: {
    backgroundColor: 'rgba(255,255,255,0.4)',
    width: 16,
    height: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 6,
  },
  verifiedText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  statsRow: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  statsItem: {
    color: 'rgba(255,255,255,0.9)',
    marginRight: 20,
    fontSize: 16,
  },
  statsNum: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
  tagsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  tagText: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 14,
  },
  addTagButton: {
    backgroundColor: 'rgba(255,255,255,0.3)',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
    marginLeft: 10,
  },
  addTagText: {
    color: '#fff',
    fontSize: 12,
  },
  mainContentCard: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
    marginTop: -10, // 覆盖背景图边缘
    paddingTop: 20,
    flex: 1,
  },
  sectionContainer: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  allLink: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  allLinkText: {
    color: '#999',
    fontSize: 14,
  },
  arrowIcon: {
    color: '#999',
    fontSize: 14,
    marginLeft: 4,
  },
  menuGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  menuItem: {
    width: (width - 40) / 4,
    alignItems: 'center',
    marginBottom: 25,
  },
  menuIcon: {
    width: 48,
    height: 48,
    marginBottom: 10,
  },
  menuText: {
    fontSize: 13,
    color: '#333',
  },
  bannerContainer: {
    paddingHorizontal: 16,
    marginBottom: 25,
  },
  bannerContent: {
    backgroundColor: '#f0f6ff',
    borderRadius: 12,
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  bannerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 8,
  },
  bannerSubTitle: {
    fontSize: 14,
    color: '#666',
  },
  goButton: {
    backgroundColor: '#fff',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#eee',
  },
  goButtonText: {
    color: '#3d85f5',
    fontSize: 14,
    fontWeight: '500',
  },
  tabsContainer: {
    borderTopWidth: 0.5,
    borderColor: '#eee',
  },
  tabHeader: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 15,
  },
  tabItem: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 10,
  },
  tabText: {
    fontSize: 16,
    color: '#999',
  },
  activeTabText: {
    color: '#333',
    fontWeight: 'bold',
  },
  activeIndicator: {
    position: 'absolute',
    bottom: -15,
    width: 40,
    height: 2,
    backgroundColor: '#3d85f5',
  },
  filterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 0.5,
    borderColor: '#f5f5f5',
  },
  filterCapsule: {
    backgroundColor: '#f5f5f5',
    paddingHorizontal: 15,
    paddingVertical: 6,
    borderRadius: 15,
    marginRight: 20,
  },
  filterActiveText: {
    color: '#333',
    fontWeight: '500',
    fontSize: 14,
  },
  filterInactiveText: {
    color: '#999',
    fontSize: 14,
  },
  searchIconWrapper: {
    marginLeft: 'auto',
    width: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchIconDot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    borderWidth: 1.5,
    borderColor: '#666',
  },
  searchIconLine: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 6,
    height: 1.5,
    backgroundColor: '#666',
    transform: [{ rotate: '45deg' }],
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 60,
  },
  emptyIcon: {
    width: 27,
    height: 40,
    marginBottom: 20,
  },
  emptyText: {
    fontSize: 14,
    color: '#999',
  },
  navBarContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    borderBottomWidth: 0.5,
    borderColor: 'rgba(255,255,255,0.1)', // 减弱边框感
    zIndex: 100,
    overflow: 'hidden', // 确保渐变背景不溢出
  },
  navBarContent: {
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  navBarTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff', // 统一移至样式表
  },
});
