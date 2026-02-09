import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Image,
  StyleSheet,
  Dimensions,
  FlatList,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import { colors } from '../styles/commonStyles';


import AdBanner from '../ads/AdBanner';
import InterstitialAdComp from '../ads/InterstitialAdComp';



const { width, height } = Dimensions.get('window');
const CARD_WIDTH = (width - 48) / 2;

function HomeScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeBannerIndex, setActiveBannerIndex] = useState(0);
  const [favorites, setFavorites] = useState([]);
  const [cart, setCart] = useState({});
  const bannerScrollRef = React.useRef(null);

  const toggleFavorite = productId => {
    setFavorites(prev => {
      if (prev.includes(productId)) {
        return prev.filter(id => id !== productId);
      } else {
        return [...prev, productId];
      }
    });
  };

  const addToCart = product => {
    setCart(prev => ({
      ...prev,
      [product.id]: {
        ...product,
        quantity: (prev[product.id]?.quantity || 0) + 1,
      },
    }));
  };

  const updateCartQuantity = (productId, change) => {
    setCart(prev => {
      const currentQuantity = prev[productId]?.quantity || 0;
      const newQuantity = currentQuantity + change;

      if (newQuantity <= 0) {
        const { [productId]: removed, ...rest } = prev;
        return rest;
      }

      return {
        ...prev,
        [productId]: {
          ...prev[productId],
          quantity: newQuantity,
        },
      };
    });
  };

  const getTotalCartItems = () => {
    return Object.values(cart).reduce(
      (total, item) => total + item.quantity,
      0,
    );
  };

  // Categories data
  const categories = [
    {
      id: 'all',
      name: 'All',
      icon: require('../../assets/categories/all.png'),
    },
    {
      id: 1,
      name: 'Electronics',
      icon: require('../../assets/categories/electronics.png'),
    },
    {
      id: 2,
      name: 'Fashion',
      icon: require('../../assets/categories/fashion.png'),
    },
    { id: 3, name: 'Home', icon: require('../../assets/categories/home.png') },
    {
      id: 4,
      name: 'Beauty',
      icon: require('../../assets/categories/beauty.png'),
    },
    {
      id: 5,
      name: 'Sports',
      icon: require('../../assets/categories/sports.png'),
    },
  ];

  // Featured products
  const featuredProducts = [
    {
      id: 1,
      name: 'Luxury Wrist Watch (Silver)',
      price: 12999,
      oldPrice: 19999,
      rating: 4.9,
      reviews: 215,
      image: {
        uri: 'https://images.pexels.com/photos/277319/pexels-photo-277319.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
      },
      discount: 35,
      inStock: true,
    },
    {
      id: 2,
      name: 'Wireless Noise-Cancelling Headphones',
      price: 6499,
      oldPrice: 8999,
      rating: 4.7,
      reviews: 380,
      image: {
        uri: 'https://images.pexels.com/photos/3780681/pexels-photo-3780681.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
      },
      discount: 28,
      inStock: true,
    },
    {
      id: 3,
      name: 'Ergonomic Office Chair',
      price: 8999,
      oldPrice: 12999,
      rating: 4.6,
      reviews: 155,
      image: {
        uri: 'https://images.pexels.com/photos/4044566/pexels-photo-4044566.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
      },
      discount: 31,
      inStock: false,
    },
    {
      id: 4,
      name: 'Professional DSLR Camera Kit',
      price: 45999,
      oldPrice: 62999,
      rating: 4.8,
      reviews: 92,
      image: {
        uri: 'https://images.pexels.com/photos/90946/pexels-photo-90946.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
      },
      discount: 27,
      inStock: true,
    },
    {
      id: 5,
      name: 'Smart Fitness Tracker (Black)',
      price: 3199,
      oldPrice: 4999,
      rating: 4.5,
      reviews: 412,
      image: {
        uri: 'https://images.pexels.com/photos/437036/pexels-photo-437036.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
      },
      discount: 36,
      inStock: true,
    },
    {
      id: 6,
      name: 'Portable Bluetooth Speaker',
      price: 2799,
      oldPrice: 3999,
      rating: 4.7,
      reviews: 298,
      image: {
        uri: 'https://images.pexels.com/photos/159888/pexels-photo-159888.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
      },
      discount: 30,
      inStock: true,
    },
    {
      id: 7,
      name: 'Premium Leather Wallet',
      price: 1999,
      oldPrice: 2799,
      rating: 4.9,
      reviews: 105,
      image: {
        uri: 'https://images.pexels.com/photos/1848569/pexels-photo-1848569.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
      },
      discount: 28,
      inStock: true,
    },
    {
      id: 8,
      name: 'Modern Table Lamp',
      price: 3499,
      oldPrice: 4499,
      rating: 4.6,
      reviews: 77,
      image: { uri: 'https://m.media-amazon.com/images/I/71D2YNJoNNL.jpg' },
      discount: 22,
      inStock: true,
    },
    {
      id: 9,
      name: 'Electric Coffee Grinder',
      price: 2199,
      oldPrice: 3299,
      rating: 4.8,
      reviews: 140,
      image: {
        uri: 'https://images.pexels.com/photos/208805/pexels-photo-208805.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
      },
      discount: 33,
      inStock: false,
    },
    {
      id: 10,
      name: 'Portable Power Bank (10000mAh)',
      price: 1499,
      oldPrice: 2199,
      rating: 4.7,
      reviews: 550,
      image: {
        uri: 'https://images.pexels.com/photos/583842/pexels-photo-583842.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
      },
      discount: 32,
      inStock: true,
    },
  ];

  const deals = [
    {
      id: 1,
      title: 'Flash Sale',
      subtitle: 'Up to 70% OFF',
      time: '02:45:30',
      gradient: ['#FF6B6B', '#FF8E53'],
    },
    {
      id: 2,
      title: 'New Arrivals',
      subtitle: 'Fresh Collection',
      time: '12:30:00',
      gradient: ['#4ECDC4', '#44A08D'],
    },
    {
      id: 3,
      title: 'Mega Deals',
      subtitle: 'Best Prices',
      time: '05:15:45',
      gradient: ['#A8E6CF', '#56AB91'],
    },
  ];

  const handleBannerScroll = event => {
    const scrollPosition = event.nativeEvent.contentOffset.x;
    const index = Math.round(scrollPosition / (width - 40));
    setActiveBannerIndex(index);
  };

  const renderProductCard = ({ item }) => {
    const isFavorite = favorites.includes(item.id);
    const cartItem = cart[item.id];
    const inCart = cartItem && cartItem.quantity > 0;

    return (
      <View style={styles.productCard}>
        {item.discount > 0 && (
          <View style={styles.discountBadge}>
            <Text style={styles.discountText}>-{item.discount}%</Text>
          </View>
        )}

        <TouchableOpacity
          style={styles.wishlistBtn}
          onPress={() => toggleFavorite(item.id)}
        >
          <Text style={styles.wishlistIcon}>
            {isFavorite ? (
              <Ionicons name="heart" size={22} color="#fe0000ff" />
            ) : (
              <Ionicons name="heart-outline" size={22} color="#333" />
            )}
          </Text>
        </TouchableOpacity>

        <View style={styles.productImageContainer}>
          {/* <Text style={styles.productEmoji}>{item.image}</Text> */}
          <Image source={item.image} style={styles.productImage} />
        </View>

        {/* <View style={styles.productInfo}>
          <Text style={styles.productName} numberOfLines={2}>
            {item.name}
          </Text>

          <View style={styles.ratingContainer}>
            <Text style={styles.starIcon}>⭐</Text>
            <Text style={styles.ratingText}>{item.rating}</Text>
            <Text style={styles.reviewsText}>({item.reviews})</Text>
          </View>

          <View style={styles.priceContainer}>
            <View>
              <Text style={styles.currentPrice}>
                ৳{item.price.toLocaleString()}
              </Text>
              {item.oldPrice && (
                <Text style={styles.oldPrice}>
                  ৳{item.oldPrice.toLocaleString()}
                </Text>
              )}
            </View>

            {!inCart ? (
              <TouchableOpacity
                style={styles.addToCartBtn}
                onPress={() => addToCart(item)}
                disabled={!item.inStock}
              >
                <Text style={styles.addToCartIcon}>+</Text>
              </TouchableOpacity>
            ) : (
              <View style={styles.quantityControl}>
                <TouchableOpacity
                  style={styles.quantityBtn}
                  onPress={() => updateCartQuantity(item.id, -1)}
                >
                  <Text style={styles.quantityBtnText}>-</Text>
                </TouchableOpacity>
                <Text style={styles.quantityText}>{cartItem.quantity}</Text>
                <TouchableOpacity
                  style={styles.quantityBtn}
                  onPress={() => updateCartQuantity(item.id, 1)}
                >
                  <Text style={styles.quantityBtnText}>+</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>

          {!item.inStock && (
            <View style={styles.outOfStock}>
              <Text style={styles.outOfStockText}>Out of Stock</Text>
            </View>
          )}
        </View> */}

        <View style={styles.productInfo}>
          {/* Product Name */}
          <Text style={styles.productName} numberOfLines={2}>
            {item.name}
          </Text>

          {/* Rating */}
          <View style={styles.ratingContainer}>
            <Text style={styles.starIcon}>⭐</Text>
            <Text style={styles.ratingText}>{item.rating}</Text>
            <Text style={styles.reviewsText}>({item.reviews})</Text>
          </View>

          {/* Conditional: In stock or not */}
          {item.inStock ? (
            // 🟢 Show Price + Add to Cart
            <View style={styles.priceContainer}>
              <View>
                <Text style={styles.currentPrice}>
                  ৳{item.price.toLocaleString()}
                </Text>
                {item.oldPrice && (
                  <Text style={styles.oldPrice}>
                    ৳{item.oldPrice.toLocaleString()}
                  </Text>
                )}
              </View>

              {/* Add to Cart or Quantity Control */}
              {!inCart ? (
                <TouchableOpacity
                  style={styles.addToCartBtn}
                  onPress={() => addToCart(item)}
                >
                  <Text style={styles.addToCartIcon}>+</Text>
                </TouchableOpacity>
              ) : (
                <View style={styles.quantityControl}>
                  <TouchableOpacity
                    style={styles.quantityBtn}
                    onPress={() => updateCartQuantity(item.id, -1)}
                  >
                    <Text style={styles.quantityBtnText}>-</Text>
                  </TouchableOpacity>
                  <Text style={styles.quantityText}>{cartItem.quantity}</Text>
                  <TouchableOpacity
                    style={styles.quantityBtn}
                    onPress={() => updateCartQuantity(item.id, 1)}
                  >
                    <Text style={styles.quantityBtnText}>+</Text>
                  </TouchableOpacity>
                </View>
              )}
            </View>
          ) : (
            // 🔴 Out of Stock Below Rating
            <View style={styles.outOfStockContainer}>
              <Text style={styles.outOfStockText}>Out of Stock</Text>
            </View>
          )}
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          {/* <Text style={styles.headerGreeting}>Hello 👋</Text>
          <Text style={styles.headerTitle}>Cartella</Text> */}
          <Image
            source={require('../../assets/logo/cartella_logo.png')}
            style={styles.brandLogo}
          />
        </View>
        <View style={styles.headerRight}>
          <TouchableOpacity style={styles.notificationBtn}>
            {/* <Text style={styles.notificationIcon}>🔔</Text> */}
            <Image
              source={require('../../assets/assetsIcons/notification.png')}
              style={styles.notificationIcon}
            />
            <View style={styles.notificationDot} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.cartBtn}>
            {/* <Text style={styles.cartIcon}>🛒</Text> */}
            <Image
              source={require('../../assets/assetsIcons/cart.png')}
              style={styles.notificationIcon}
            />
            <View style={styles.cartBadge}>
              <Text style={styles.cartBadgeText}>{getTotalCartItems()}</Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Search Bar */}
        <View style={styles.searchSection}>
          <View style={styles.searchBar}>
            <Text style={styles.searchIcon}>🔍</Text>
            <TextInput
              style={styles.searchInput}
              placeholder="Search products, brands..."
              placeholderTextColor="#999"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
            {searchQuery.length > 0 && (
              <TouchableOpacity onPress={() => setSearchQuery('')}>
                <Text style={styles.clearIcon}>✕</Text>
              </TouchableOpacity>
            )}
          </View>
          <TouchableOpacity style={styles.filterBtn}>
            <Text style={styles.filterIcon}>⚙️</Text>
          </TouchableOpacity>
        </View>

        {/* Promotional Banners */}
        <View style={styles.bannersSection}>
          <ScrollView
            ref={bannerScrollRef}
            horizontal
            showsHorizontalScrollIndicator={false}
            pagingEnabled
            decelerationRate="fast"
            snapToAlignment="center"
            snapToInterval={width - 24}
            onScroll={handleBannerScroll}
            scrollEventThrottle={16}
            contentContainerStyle={styles.bannersContainer}
          >
            {deals.map((deal, index) => (
              <TouchableOpacity
                key={deal.id}
                activeOpacity={0.9}
                style={[
                  styles.bannerWrapper,
                  index === 0 && styles.firstBanner,
                ]}
              >
                <LinearGradient
                  colors={deal.gradient}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.bannerGradient}
                >
                  <View style={styles.bannerContent}>
                    <Text style={styles.bannerTitle}>{deal.title}</Text>
                    <Text style={styles.bannerSubtitle}>{deal.subtitle}</Text>
                    <View style={styles.bannerFooter}>
                      <Text style={styles.bannerTime}>⏰ {deal.time}</Text>
                      <Text style={styles.bannerCTA}>Shop Now →</Text>
                    </View>
                  </View>
                </LinearGradient>
              </TouchableOpacity>
            ))}
          </ScrollView>
          <View style={styles.bannerDots}>
            {deals.map((_, index) => (
              <View
                key={index}
                style={[
                  styles.dot,
                  activeBannerIndex === index && styles.activeDot,
                ]}
              />
            ))}
          </View>
        </View>

        {/* Categories */}
        <View style={styles.categoriesSection}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesContainer}
          >
            {categories.map(category => (
              <View
                key={category.id}
                style={{
                  alignItems: 'center',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  marginRight: 10,
                  gap: 2,
                }}
              >
                <TouchableOpacity
                  key={category.id}
                  style={[
                    styles.categoryChip,
                    activeCategory === category.name &&
                      styles.activeCategoryChip,
                  ]}
                  onPress={() => setActiveCategory(category.name)}
                >
                  {/* <Text style={styles.categoryEmoji}>{category.icon}</Text> */}
                  <Image source={category.icon} style={styles.categoryEmoji} />
                </TouchableOpacity>
                <View>
                  <Text
                    style={[
                      styles.categoryText,
                      activeCategory === category.name &&
                        styles.activeCategoryText,
                    ]}
                  >
                    {category.name}
                  </Text>
                </View>
              </View>
            ))}
          </ScrollView>
        </View>

        {/* Section Header */}
        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>Featured Products</Text>
            <Text style={styles.sectionSubtitle}>Hand-picked for you</Text>
          </View>
          <TouchableOpacity>
            <Text style={styles.seeAllBtn}>See All →</Text>
          </TouchableOpacity>
        </View>

        {/* Products Grid */}
        <View style={styles.productsGrid}>
          {featuredProducts.map(product => (
            <View key={product.id} style={styles.productCardWrapper}>
              {renderProductCard({ item: product })}
            </View>
          ))}
        </View>



<AdBanner />

<InterstitialAdComp />



        {/* Bottom Spacing */}
        <View style={styles.bottomSpace} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFAFA',
  },
  scrollContent: {
    paddingBottom: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  headerLeft: {
    flex: 1,
  },
  brandLogo: {
    width: '70%',
    height: 50,
    resizeMode: 'cover',
    // borderWidth:1,
    marginLeft: '-15%',
  },
  headerGreeting: {
    fontSize: 13,
    color: '#888',
    marginBottom: 2,
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: '700',
    color: '#1A1A1A',
    letterSpacing: -0.5,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  notificationBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#F8F8F8',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  notificationIcon: {
    // fontSize: 20,
    width: 24,
    height: 24,
  },
  notificationDot: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FF6B6B',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  cartBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#F8F8F8',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  cartIcon: {
    fontSize: 20,
  },
  cartBadge: {
    position: 'absolute',
    top: -4,
    right: -4,
    backgroundColor: '#FF6B6B',
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 6,
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  cartBadgeText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
  },
  searchSection: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
    gap: 12,
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingHorizontal: 16,
    height: 52,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  searchIcon: {
    fontSize: 18,
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: '#1A1A1A',
  },
  clearIcon: {
    fontSize: 16,
    color: '#999',
    padding: 4,
  },
  filterBtn: {
    width: 52,
    height: 52,
    borderRadius: 16,
    backgroundColor: '#f3f0f0ff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  filterIcon: {
    fontSize: 20,
  },
  bannersSection: {
    marginBottom: 20,
  },
  bannersContainer: {
    paddingLeft: 20,
    paddingRight: 4,
  },
  bannerWrapper: {
    width: width - 40,
    height: 160,
    marginRight: 16,
  },
  firstBanner: {
    marginLeft: 0,
  },
  bannerGradient: {
    flex: 1,
    borderRadius: 20,
    padding: 20,
    justifyContent: 'space-between',
  },
  bannerContent: {
    flex: 1,
    justifyContent: 'space-between',
  },
  bannerTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: -0.5,
  },
  bannerSubtitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
    opacity: 0.95,
    marginTop: 4,
  },
  bannerFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 'auto',
  },
  bannerTime: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  bannerCTA: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  bannerDots: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 12,
    gap: 6,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#DDD',
  },
  activeDot: {
    width: 20,
    backgroundColor: '#1A1A1A',
  },
  categoriesSection: {
    marginBottom: 24,
  },
  categoriesContainer: {
    paddingHorizontal: 20,
    gap: 10,
  },
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 100,
    backgroundColor: '#FFFFFF',
    // gap: 8,
    borderWidth: 1,
    borderColor: '#F0F0F0',

    width: 60,
    height: 60,
    justifyContent: 'center',
  },
  activeCategoryChip: {
    backgroundColor: colors.greenLight1,
    borderColor: colors.green,
  },
  categoryEmoji: {
    // fontSize: 18,
    width: 24,
    height: 24,
    resizeMode: 'contain',
  },
  categoryText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#666',
  },
  activeCategoryText: {
    color: colors.green,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1A1A1A',
    letterSpacing: -0.5,
  },
  sectionSubtitle: {
    fontSize: 13,
    color: '#888',
    marginTop: 2,
  },
  seeAllBtn: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
  },
  productsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 16,
    gap: 16,
  },
  productCardWrapper: {
    width: CARD_WIDTH,
  },
  productCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    overflow: 'hidden',
    position: 'relative',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 3,
  },
  discountBadge: {
    position: 'absolute',
    top: 12,
    left: 12,
    backgroundColor: '#FF6B6B',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    zIndex: 2,
  },
  discountText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  wishlistBtn: {
    position: 'absolute',
    top: 12,
    right: 12,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  wishlistIcon: {
    fontSize: 18,
    color: '#FF6B6B',
  },
  productImageContainer: {
    height: 140,
    justifyContent: 'center',
    alignItems: 'center',
    // backgroundColor: '#F8F8F8',
    backgroundColor: colors.greenLight,
  },
  productImage: {
    // fontSize: 64,
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  productInfo: {
    padding: 14,
  },
  productName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1A1A1A',
    lineHeight: 20,
    marginBottom: 8,
    height: 40,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  starIcon: {
    fontSize: 14,
    marginRight: 4,
  },
  ratingText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1A1A1A',
    marginRight: 4,
  },
  reviewsText: {
    fontSize: 12,
    color: '#999',
  },
  priceContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  currentPrice: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 2,
  },
  oldPrice: {
    fontSize: 13,
    color: '#999',
    textDecorationLine: 'line-through',
  },
  addToCartBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.green,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addToCartIcon: {
    fontSize: 20,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  quantityControl: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.greenLight,
    borderRadius: 20,
    paddingHorizontal: 4,
    paddingVertical: 4,
    gap: 8,
  },
  quantityBtn: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.green,
    justifyContent: 'center',
    alignItems: 'center',
  },
  quantityBtnText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#ffffff',
  },
  quantityText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#000000',
    minWidth: 20,
    textAlign: 'center',
  },
  outOfStock: {
    position: 'absolute',
    bottom: 14,
    left: 14,
    right: 14,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    paddingVertical: 6,
    borderRadius: 8,
    alignItems: 'center',
  },
  // outOfStockText: {
  //   color: '#FFFFFF',
  //   fontSize: 12,
  //   fontWeight: '600',
  // },

  outOfStockContainer: {
    marginTop: 8,
    paddingVertical: 6,
    alignItems: 'center',
    backgroundColor: '#ffe6e6',
    borderRadius: 6,
  },
  outOfStockText: {
    color: '#d9534f',
    fontWeight: '600',
    fontSize: 13,
  },

  bottomSpace: {
    height: 20,
  },
});

export default HomeScreen;
