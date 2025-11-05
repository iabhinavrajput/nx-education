import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  Platform,
} from 'react-native';
import {useTheme} from '../../context/ThemeContext';
import {useGetAllBlogsQuery} from '../../services/blogs';
import {BlogCard, GradientHeader} from '../../components';
import {useTranslation} from 'react-i18next';

const Blogs: React.FC = ({navigation}) => {
  const {theme} = useTheme();
  const {data, isLoading, error} = useGetAllBlogsQuery();
  const blogs = data?.data || [];
  const {t} = useTranslation();
  if (isLoading) {
    return (
      <View style={[styles.centered, {backgroundColor: theme.background}]}>
        <ActivityIndicator size="large" color="#d6336c" />
      </View>
    );
  }

  if (error) {
    return (
      <View style={[styles.centered, {backgroundColor: theme.background}]}>
        <Text style={{color: theme.text}}>Failed to load blogs.</Text>
      </View>
    );
  }

  const openBlogDetails = (blogId: string) => {
    navigation.navigate('blogdetails', {blogId});
  };

  return (
    <View style={[styles.container, {backgroundColor: theme.background}]}>
      <GradientHeader title={t('gradientHeader.blogs')} />

      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          Platform.OS === 'ios' && {paddingBottom: 160},
        ]}
        style={styles.content}
        showsVerticalScrollIndicator={false}>
        {blogs.map((item: any, index: number) => (
          <BlogCard
            key={index}
            title={item.blog_title || 'Untitled'}
            author={item.author || 'Unknown'}
            date={item.formatted_date || ''}
            readTime={item.read_time || 1}
            imageUrl={`https://nxeducation.com/${item.blogimage}`}
            onReadMore={() => openBlogDetails(item.id)}
          />
        ))}
      </ScrollView>
    </View>
  );
};

export default Blogs;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 128, // Default; iOS-specific padding added conditionally
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
