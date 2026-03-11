import { View, Text, StyleSheet } from 'react-native'
import React from 'react'
import type { ChannelRoute } from './models/model';

interface NewsListViewProps {
  channel: ChannelRoute
}

function NewsListView({channel}: NewsListViewProps) {
  return (
    <View style={styles.container}>
      <Text>HomeNewsListView: {channel.title} {channel.type}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
})

const HomeNewsListView = React.memo(NewsListView)
HomeNewsListView.displayName = 'HomeNewsListView'
export default HomeNewsListView