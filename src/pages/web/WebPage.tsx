import React, { useLayoutEffect } from 'react';
import { View, StyleSheet, ActivityIndicator } from 'react-native';
import { WebView } from 'react-native-webview';
import { useNavigation } from '@react-navigation/native';

interface WebPageProps {
  route: {
    params: {
      url: string;
      title?: string;
    };
  };
}

const WebPage: React.FC<WebPageProps> = ({ route }) => {
  const navigation = useNavigation();
  const { url, title } = route.params;

  // 动态设置导航栏标题
  useLayoutEffect(() => {
    navigation.setOptions({
      title: title || '加载中...',
    });
  }, [navigation, title]);

  return (
    <View style={styles.container}>
      <WebView
        source={{ uri: url }}
        style={styles.webview}
        startInLoadingState={true}
        renderLoading={() => (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#FF6B6B" />
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  webview: {
    flex: 1,
  },
  loadingContainer: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ffffff',
  },
});

export default WebPage;
