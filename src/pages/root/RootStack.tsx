import { createStaticNavigation } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomePage from '../home/HomePage';
import DemoPage from '../demo/DemoPage';
import ToolPage from '../tool/ToolPage';
import MinePage from '../mine/MinePage';
import WebPage from '../web/WebPage';
import { Image, StyleSheet } from 'react-native';



// 这里的图片路径请根据你项目的实际存放位置修改
const TabIcons = {
  Home: {
    inactive: require('../../../assets/tab_home_default.png'),
    active: require('../../../assets/tab_home_selected.png'),
  },
  Demo: {
    inactive: require('../../../assets/tab_demo_default.png'),
    active: require('../../../assets/tab_demo_selected.png'),
  }, 
  Tool: {
    inactive: require('../../../assets/tab_tool_default.png'),
    active: require('../../../assets/tab_tool_selected.png'),
  },
  Mine: {
    inactive: require('../../../assets/tab_mine_default.png'),
    active: require('../../../assets/tab_mine_selected.png'),
  },
};

const TabNavigator = createBottomTabNavigator({
  screenOptions: ({route}) => ({
      headerShown: true,
      tabBarIcon: ({focused}) => {
        const iconName = focused ? TabIcons[route.name as keyof typeof TabIcons].active : TabIcons[route.name as keyof typeof TabIcons].inactive;
        return <Image source={iconName} style={styles.tabIcon} />;
      },
      tabBarActiveTintColor: '#FF6B6B',
      tabBarInactiveTintColor: '#4B5563',
    }),
  screens: {
    Home: {
      screen: HomePage,
      options: {
        title: '首页',
      },
    },
    Demo: {
      screen: DemoPage,
      options: {
        title: 'Demo'
      },
    },
    Tool: {
      screen: ToolPage,
      options: {
        title: '工具',
      },
    },
    Mine: {
      screen: MinePage,
      options: {
        title: '我的',
      },
    },
  },
});

const RootStack = createNativeStackNavigator({
  screens: {
    Tabs: {
      screen: TabNavigator,
      options: {
        headerShown: false,
      },
    },
    Web: {
      screen: WebPage,
      options: {
        title: '详情',
      },
    },
  },
  screenOptions: {
    headerBackButtonDisplayMode: 'minimal',
    headerTitleAlign: 'center',
    statusBarStyle: 'dark'
  },
});

const styles = StyleSheet.create({
  tabIcon: {
    width: 15,
    height: 15,
  },
});

export const Navigation = createStaticNavigation(RootStack);