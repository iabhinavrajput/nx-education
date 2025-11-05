import * as React from 'react';
import {
  View,
  StyleSheet,
  Image,
  TouchableOpacity,
  Dimensions,
  Text,
} from 'react-native';
import Swiper from 'react-native-swiper';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder'; // Import SkeletonPlaceholder
import {useGetSliderImagesQuery} from '../services/genericApi';
// Import the API hook

const {width} = Dimensions.get('window');
const cardWidth = width - 40; // margin both sides
const cardHeight = 180; // you can tweak height as per Figma

const Carousel = () => {
  const {data, error, isLoading} = useGetSliderImagesQuery(); // Call the API hook
  // console.log('error', data);
  // Handle error state
  if (error) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Failed to load images</Text>
      </View>
    );
  }

  // Show skeleton loader when loading
  if (isLoading) {
    return (
      <View style={styles.wrapper}>
        <SkeletonPlaceholder>
          <View style={styles.skeletonCard}>
            <View style={styles.skeletonImage} />
          </View>
        </SkeletonPlaceholder>
      </View>
    );
  }

  // Ensure the images array exists in the response data
  const imageUrls = data?.images?.map(item => item.image_url) || [];

  return (
    <View style={styles.wrapper}>
      <Swiper
        autoplay
        loop
        autoplayTimeout={5}
        showsPagination
        showsButtons={false}
        paginationStyle={styles.paginationStyle}
        dotColor="#CCCCCC"
        activeDotColor="#F0597A"
        dotStyle={styles.dotStyle}
        activeDotStyle={styles.activeDot}
        containerStyle={styles.swiperContainer}>
        {imageUrls.map((url, i) => (
          <View style={styles.slide} key={i}>
            <TouchableOpacity activeOpacity={0.9}>
              <View style={styles.card}>
                <Image style={styles.image} source={{uri: url}} />
              </View>
            </TouchableOpacity>
          </View>
        ))}
      </Swiper>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    height: cardHeight + 50, // space for dots
    justifyContent: 'center',
    alignItems: 'center',
  },
  swiperContainer: {
    width: cardWidth,
  },
  slide: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    width: cardWidth,
    height: cardHeight,
    borderRadius: 16,
    overflow: 'hidden',

    shadowOpacity: 0.1,
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
  },
  paginationStyle: {
    bottom: 10,
  },
  dotStyle: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#ccc',
    marginHorizontal: 4,
  },
  activeDot: {
    width: 24,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#F0597A',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    fontSize: 16,
    color: 'red',
  },
  skeletonCard: {
    width: cardWidth,
    height: cardHeight,
    borderRadius: 16,
  },
  skeletonImage: {
    width: '100%',
    height: '100%',
    borderRadius: 16,
  },
});

export default Carousel;
