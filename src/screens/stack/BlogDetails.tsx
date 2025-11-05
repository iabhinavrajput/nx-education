import React, {useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  Share,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import {useTheme} from '../../context/ThemeContext';
import {useGetBlogDetailsQuery} from '../../services/blogs';
import {GradientHeader} from '../../components';
import ShareIcon from '../../assets/icons/shareIcon.png';
import ClockIcon from '../../assets/icons/clockIcon.png';
import {useTranslation} from 'react-i18next';

const BlogDetails: React.FC = ({route}) => {
  const {t} = useTranslation();
  const {theme} = useTheme();
  const {blogId} = route.params; // Get blogId from navigation params
  console.log('blogId', blogId);
  // Fetch blog details using the blogId
  const {data: blog, isLoading, error} = useGetBlogDetailsQuery(blogId);
  console.log('blogDetails', blog, error);
  const onShare = async () => {
    try {
      const deepLink = `myapp://blogdetails/${blogId}`;
      await Share.share({
        message: `Check out this blog in the app: ${deepLink}`,
      });
      console.log('Shared deep link:', deepLink);
    } catch (error) {
      console.error('Error sharing blog:', error);
    }
  };

  if (isLoading) {
    return (
      <View
        style={[
          styles.container,
          {
            backgroundColor: theme.background,
            justifyContent: 'center',
            alignItems: 'center',
          },
        ]}>
        <ActivityIndicator size="large" color="#d6336c" />
      </View>
    );
  }

  if (error || !blog) {
    return (
      <View style={[styles.container, {backgroundColor: theme.background}]}>
        <Text style={{color: theme.text}}>Failed to load blog details.</Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, {backgroundColor: theme.background}]}>
      <GradientHeader title={t('gradientHeader.blog')} />
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={{paddingBottom: 32}}
        showsVerticalScrollIndicator={false}>
        {/* Blog Image */}
        <View style={styles.imageWrapper}>
          <Image
            source={{uri: `https://nxeducation.com/${blog?.data?.blogimage}`}}
            style={styles.image}
            resizeMode="contain"
          />
        </View>

        {/* Author, Date & Share Icon */}
        <View style={styles.metaRow}>
          <View style={styles.metaLeft}>
            <Text style={[styles.metaText, {color: theme.subText}]}>
              Author: {blog?.data?.author}
            </Text>
            <Text style={[styles.separator, {color: theme.subText}]}> | </Text>
            <Text style={[styles.metaText, {color: theme.subText}]}>
              {blog?.data?.formatted_date}
            </Text>
          </View>
        </View>

        {/* Read Time */}
        <View style={styles.readTimeContainer}>
          <Image source={ClockIcon} style={styles.icon} />
          <Text style={[styles.metaText, {color: theme.subText}]}>
            {blog?.data?.read_time} min read
          </Text>
        </View>

        {/* Blog Title */}
        <Text style={[styles.title, {color: theme.text}]}>
          {blog?.data?.blog_title}
        </Text>

        {/* Blog Description */}
        <Text style={[styles.content, {color: theme.text}]}>
          {stripHtml(blog?.data?.longdiscr)}
        </Text>

        {/* Optional Content Section */}
        {blog?.data?.blog_content ? (
          <Text style={[styles.content, {color: theme.text}]}>
            {blog?.data?.blog_content}
          </Text>
        ) : null}
      </ScrollView>
    </View>
  );
};

// Strip HTML from string
const stripHtml = (html: string) => {
  return html.replace(/<[^>]+>/g, '');
};

export default BlogDetails;

const styles = StyleSheet.create({
  container: {flex: 1},
  scrollView: {padding: 16},

  imageWrapper: {
    marginBottom: 12,
  },
  image: {
    width: '100%',
    height: 200,
    borderRadius: 12,
  },

  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
    flexWrap: 'wrap',
  },
  metaLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  metaText: {
    fontSize: 13,
    fontFamily: 'Poppins_400Regular',
  },
  separator: {
    marginHorizontal: 6,
    fontSize: 14,
    fontFamily: 'Poppins_400Regular',
  },
  shareIcon: {
    width: 18,
    height: 18,
    resizeMode: 'contain',
  },

  readTimeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  icon: {
    width: 14,
    height: 14,
    marginRight: 6,
    resizeMode: 'contain',
  },

  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 12,
    fontFamily: 'Poppins_700Bold',
  },
  content: {
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 12,
    fontFamily: 'Poppins_400Regular',
  },
});
