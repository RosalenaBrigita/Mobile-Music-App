import React, { Component } from 'react';
import {
  SafeAreaView,
  Text,
  StyleSheet,
  TouchableOpacity,
  Platform,
  ScrollView,
  View,
  Image,
} from 'react-native';

class Home extends Component {
  constructor(props) {
    super(props);
    this.state = {};
  }

  render() {
    return (
      <SafeAreaView style={styles.container}>
        <ScrollView>
          {/* Discover Section */}
          <Text style={styles.header}>Discover</Text>
          <Text style={styles.subHeader}>based on your streaming activity</Text>

          {/* Banner */}
          <View style={styles.bannerContainer}>
            <Image
              source={require('../images/foto lamour.jpg')}
              style={styles.bannerImage}
            />
            <View style={styles.row}>
              <View style={styles.leftRow}>
                <Text style={styles.bannerText}>Official Video Music</Text>
                <View style={styles.subRow}>
                  <Image
                    source={require('../images/by me.png')}
                    style={styles.circleImage}
                  />
                  <Text style={styles.bannerSubText}>by Olivia Rodrigo</Text>
                </View>
              </View>
              <TouchableOpacity style={styles.playButton} onPress = { () => this.props.navigation.navigate('Play') }>
                <Image
                  source={require('../images/play button.png')}
                  style={styles.playImage}
                />
              </TouchableOpacity>
            </View>
          </View>

          {/* Popular Section */}
          <Text style={styles.popularHeader}>Popular</Text>

          {/* List of popular items */}
          <TouchableOpacity style={styles.item}>
            <Image
              source={require('../images/olivia-rodrigo-1.jpg')}
              style={styles.itemImage}
            />
            <View>
              <Text style={styles.itemTitle}>Vampire</Text>
              <Text style={styles.itemSubtitle}>Olivia Rodrigo · 2023</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.item}>
            <Image
              source={require('../images/taylor.jpg')}
              style={styles.itemImage}
            />
            <View>
              <Text style={styles.itemTitle}>August</Text>
              <Text style={styles.itemSubtitle}>Taylor Swift · 2020</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.item}>
            <Image
              source={require('../images/niki.jpg')}
              style={styles.itemImage}
            />
            <View>
              <Text style={styles.itemTitle}>Milk Teeth</Text>
              <Text style={styles.itemSubtitle}>NIKI · 2022</Text>
            </View>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: Platform.OS === 'android' ? 25 : 0,
    backgroundColor: '#fff',
  },
  header: {
    fontSize: 30,
    fontWeight: 'bold',
    marginHorizontal: 20,
    marginTop: 20,
  },
  subHeader: {
    fontSize: 14,
    color: 'gray',
    marginHorizontal: 20,
    marginBottom: 10,
  },
  bannerContainer: {
    marginHorizontal: 20,
    marginBottom: 20,
  },
  bannerImage: {
    width: '100%',
    height: 220,
    borderRadius: 10,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center', 
    paddingHorizontal: 10,
    marginTop: -60,
    left: 15,
  },
  leftRow: {
    flexDirection: 'column',
    flex: 1,
  },
  bannerText: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },
  subRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  circleImage: {
    width: 20,
    height: 20,
    borderRadius: 10,
  },
  bannerSubText: {
    color: 'white',
    fontSize: 16,
    marginLeft: 10,
  },
  playButton: {
    width: 50,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 25,
    right: 20,
  },
  playImage: {
    width: 40,
    height: 40,
  },
  popularHeader: {
    fontSize: 20,
    fontWeight: 'bold',
    marginHorizontal: 20,
    marginTop: 10,
    marginBottom: 10,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 20,
    marginBottom: 15,
  },
  itemImage: {
    width: 60,
    height: 60,
    borderRadius: 5,
    marginRight: 15,
  },
  itemTitle: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  itemSubtitle: {
    fontSize: 14,
    color: 'gray',
  },
});

export default Home;
