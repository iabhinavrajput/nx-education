import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Platform,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {useTheme} from '../context/ThemeContext';

interface BlogCardProps {
  title: string;
  readTime: number;
  author: string;
  date: string;
  imageUrl: string;
  onReadMore: () => void;
}

const BlogCard: React.FC<BlogCardProps> = ({
  title,
  readTime,
  author,
  date,
  imageUrl,
  onReadMore,
}) => {
  const {theme} = useTheme();

  return (
    <View
      style={[
        styles.card,
        {backgroundColor: theme.background, borderColor: theme.borderColor},
      ]}>
      <Image source={{uri: imageUrl}} style={styles.image} />
      <View style={styles.content}>
        <Text
          numberOfLines={2}
          ellipsizeMode="tail"
          style={[styles.title, {color: theme.text}]}>
          {title}
        </Text>
        <Text style={[styles.metaText, {color: theme.subText}]}>
          Author : {author} <Text style={styles.pipe}>|</Text> {date}
        </Text>
        <View style={styles.bottomRow}>
          <TouchableOpacity onPress={onReadMore}>
            <LinearGradient
              colors={['#F0597A', '#982F53']}
              style={styles.readMoreBtn}
              start={{x: 0, y: 0}}
              end={{x: 1, y: 1}}>
              <Text style={styles.readMoreText}>Read More</Text>
            </LinearGradient>
          </TouchableOpacity>
          <View style={styles.readTime}>
            <Image
              source={require('../assets/icons/clockIcon.png')}
              style={[styles.clockIcon, {tintColor: theme.subText}]}
            />
            <Text style={[styles.readTimeText, {color: theme.subText}]}>
              {readTime} min read
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
};

export default BlogCard;

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    borderRadius: 12,
    borderWidth: 1,
    padding: 5,
    alignItems: 'center',
    marginVertical: 6, // reduce vertical spacing
    marginHorizontal: 10,
  },
  image: {
    width: 90,
    height: 90,
    borderRadius: 8,
    marginRight: 12,
    marginTop: -20, // 👈 shifts image up slightly
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: 15,
    marginBottom: 4,
    fontFamily: 'Poppins-SemiBold',
  },
  metaText: {
    fontSize: 13,
    marginBottom: 8,
    fontFamily: 'Poppins-Regular',
  },
  pipe: {
    marginHorizontal: 4,
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center', // Ensure both items are aligned horizontally
    justifyContent: 'space-between',
    width: '100%', // Stretch across the container's width
  },
  readMoreBtn: {
    marginBottom: 2, // No bottom margin
    paddingVertical: Platform.OS == 'ios' ? 0 : 0,
    paddingHorizontal: Platform.OS == 'ios' ? 0 : 0,
    height: 30,
    width: 100,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  readMoreText: {
    color: '#fff',
    fontSize: 13,
    fontFamily: 'Poppins-Medium',
  },
  readTime: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 6, // Adds spacing from right edge
    marginBottom: 0, // No bottom margin
  },
  clockIcon: {
    width: 16,
    height: 16,
    resizeMode: 'contain',
  },
  readTimeText: {
    marginLeft: 6,
    fontSize: 13,
    fontFamily: 'Poppins-Regular',
  },
});
