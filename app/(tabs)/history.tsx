import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

export default function History() {
  const [historyItems, setHistoryItems] = useState([
    {
      id: 1,
      title: 'React Native Navigation',
      type: 'search',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
      category: 'Development',
    },
    {
      id: 2,
      title: 'Mobile App Design Patterns',
      type: 'view',
      timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000), // 5 hours ago
      category: 'Design',
    },
    {
      id: 3,
      title: 'API Integration Guide',
      type: 'search',
      timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 day ago
      category: 'Backend',
    },
    {
      id: 4,
      title: 'TypeScript Best Practices',
      type: 'view',
      timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
      category: 'Development',
    },
    {
      id: 5,
      title: 'State Management with Redux',
      type: 'search',
      timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
      category: 'Development',
    },
    {
      id: 6,
      title: 'UI/UX Design Principles',
      type: 'view',
      timestamp: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), // 1 week ago
      category: 'Design',
    },
  ]);

  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Development', 'Design', 'Backend'];

  const formatTimeAgo = (timestamp: Date) => {
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - timestamp.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    
    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays < 7) return `${diffInDays}d ago`;
    
    const diffInWeeks = Math.floor(diffInDays / 7);
    return `${diffInWeeks}w ago`;
  };

  const getIconForType = (type: string) => {
    switch (type) {
      case 'search':
        return 'search';
      case 'view':
        return 'eye';
      default:
        return 'document';
    }
  };

  const getColorForCategory = (category: string) => {
    switch (category) {
      case 'Development':
        return '#6366f1';
      case 'Design':
        return '#ec4899';
      case 'Backend':
        return '#10b981';
      default:
        return '#9ca3af';
    }
  };

  const filteredItems = selectedCategory === 'All'
    ? historyItems
    : historyItems.filter(item => item.category === selectedCategory);

  const clearHistory = () => {
    Alert.alert(
      'Clear History',
      'Are you sure you want to clear all history items?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear',
          style: 'destructive',
          onPress: () => setHistoryItems([]),
        },
      ]
    );
  };

  const deleteItem = (id: number) => {
    setHistoryItems(prev => prev.filter(item => item.id !== id));
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>History</Text>
        {historyItems.length > 0 && (
          <TouchableOpacity onPress={clearHistory}>
            <Text style={styles.clearButton}>Clear All</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Category Filter */}
      <View style={styles.categoryContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View style={styles.categoryList}>
            {categories.map((category) => (
              <TouchableOpacity
                key={category}
                style={[
                  styles.categoryButton,
                  selectedCategory === category && styles.activeCategoryButton,
                ]}
                onPress={() => setSelectedCategory(category)}
              >
                <Text
                  style={[
                    styles.categoryText,
                    selectedCategory === category && styles.activeCategoryText,
                  ]}
                >
                  {category}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
      </View>

      {/* History Items */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {filteredItems.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Ionicons name="time-outline" size={60} color="#6b7280" />
            <Text style={styles.emptyTitle}>No History Yet</Text>
            <Text style={styles.emptyDescription}>
              Your search and browsing history will appear here
            </Text>
          </View>
        ) : (
          <View style={styles.historyList}>
            {filteredItems.map((item) => (
              <View key={item.id} style={styles.historyItem}>
                <View style={styles.itemLeft}>
                  <View style={[styles.itemIcon, { backgroundColor: getColorForCategory(item.category) }]}>
                    <Ionicons name={getIconForType(item.type) as any} size={20} color="white" />
                  </View>
                  <View style={styles.itemContent}>
                    <Text style={styles.itemTitle}>{item.title}</Text>
                    <View style={styles.itemMeta}>
                      <Text style={styles.itemCategory}>{item.category}</Text>
                      <Text style={styles.itemDot}>•</Text>
                      <Text style={styles.itemTime}>{formatTimeAgo(item.timestamp)}</Text>
                    </View>
                  </View>
                </View>
                <TouchableOpacity
                  style={styles.deleteButton}
                  onPress={() => deleteItem(item.id)}
                >
                  <Ionicons name="trash-outline" size={18} color="#ef4444" />
                </TouchableOpacity>
              </View>
            ))}
          </View>
        )}
      </ScrollView>

      {/* Stats */}
      {historyItems.length > 0 && (
        <View style={styles.statsContainer}>
          <View style={styles.statsCard}>
            <Text style={styles.statsNumber}>{historyItems.length}</Text>
            <Text style={styles.statsLabel}>Total Items</Text>
          </View>
          <View style={styles.statsCard}>
            <Text style={styles.statsNumber}>
              {historyItems.filter(item => item.type === 'search').length}
            </Text>
            <Text style={styles.statsLabel}>Searches</Text>
          </View>
          <View style={styles.statsCard}>
            <Text style={styles.statsNumber}>
              {historyItems.filter(item => item.type === 'view').length}
            </Text>
            <Text style={styles.statsLabel}>Views</Text>
          </View>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1f2937',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
  },
  clearButton: {
    color: '#ef4444',
    fontSize: 16,
    fontWeight: '500',
  },
  categoryContainer: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  categoryList: {
    flexDirection: 'row',
    gap: 8,
  },
  categoryButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#374151',
  },
  activeCategoryButton: {
    backgroundColor: '#6366f1',
  },
  categoryText: {
    color: '#9ca3af',
    fontSize: 14,
    fontWeight: '500',
  },
  activeCategoryText: {
    color: 'white',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 100,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: 'white',
    marginTop: 16,
    marginBottom: 8,
  },
  emptyDescription: {
    fontSize: 14,
    color: '#9ca3af',
    textAlign: 'center',
  },
  historyList: {
    paddingBottom: 20,
  },
  historyItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#374151',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  itemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  itemIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  itemContent: {
    flex: 1,
  },
  itemTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: 'white',
    marginBottom: 4,
  },
  itemMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  itemCategory: {
    fontSize: 12,
    color: '#9ca3af',
  },
  itemDot: {
    fontSize: 12,
    color: '#6b7280',
    marginHorizontal: 6,
  },
  itemTime: {
    fontSize: 12,
    color: '#9ca3af',
  },
  deleteButton: {
    padding: 8,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 20,
    borderTopWidth: 1,
    borderTopColor: '#374151',
  },
  statsCard: {
    alignItems: 'center',
  },
  statsNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#6366f1',
  },
  statsLabel: {
    fontSize: 12,
    color: '#9ca3af',
    marginTop: 4,
  },
});