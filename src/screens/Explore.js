import React, { Component } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  Dimensions,
  ScrollView,
} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';

const { width } = Dimensions.get('window');

class Explore extends Component {
  constructor(props) {
    super(props);
    this.state = {
      genres: [
        { id: '1', title: 'Rock', image: require('../images/rock.jpg') },
        { id: '2', title: 'Jazz', image: require('../images/jazz.jpg') },
        { id: '3', title: 'Pop', image: require('../images/pop.jpg') },
        { id: '4', title: 'Classic', image: require('../images/classic.jpg') },
        { id: '5', title: 'Blues', image: require('../images/blues.jpg') },
        { id: '6', title: 'Disco', image: require('../images/disco.jpg') },
        { id: '7', title: 'Country', image: require('../images/country.jpg') },
        { id: '8', title: 'Hiphop', image: require('../images/hiphop.jpg') },
        { id: '9', title: 'Punk', image: require('../images/punk.jpg') },
      ],
      tabs: ['Genre', 'Mood', 'Artist', 'Playlist'], 
      activeTab: 'Genre', 
      searchQuery: '',
    };
  }

  setActiveTab = (tab) => {
    this.setState({ activeTab: tab });
  };

  renderTab = () => {
    const { tabs, activeTab } = this.state;
    return (
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.tabContainer}
      >
        {tabs.map((tab, index) => (
          <TouchableOpacity
            key={index}
            onPress={() => this.setActiveTab(tab)}
            style={styles.tabItem}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === tab ? styles.activeTabText : null,
              ]}
            >
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    );
  };

  renderGenre = ({ item }) => {
    return (
      <TouchableOpacity style={styles.genreContainer}>
        <Image source={item.image} style={styles.genreImage} />
        <Text style={styles.genreText}>{item.title}</Text>
      </TouchableOpacity>
    );
  };

  render() {
    const { genres, searchQuery } = this.state;

    return (
      <View style={styles.container}>
        {/* Search Bar Container */}
        <View style={styles.searchContainer}>
          <Text style={styles.searchTitle}>Search</Text>
          <View style={styles.searchBar}>
            <Icon name="search" size={20} color="#999" style={styles.searchIcon} />
            <TextInput
              style={styles.searchInput}
              placeholder="Artists, Songs, Albums, and More"
              placeholderTextColor="#999"
              value={searchQuery}
              onChangeText={(text) => this.setState({ searchQuery: text })}
            />
          </View>
        </View>

        {/* Render the tabs */}
        {this.renderTab()}

        {/* Genre list */}
        <FlatList
          data={genres}
          numColumns={3} 
          renderItem={this.renderGenre}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.genreList}
        />
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  searchContainer: {
    padding: 15,
    top: 50,
    backgroundColor: '#5783A8', 
  },
  searchTitle: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#d9d9d9', 
    borderRadius: 8,
    paddingHorizontal: 10,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#333',
    paddingVertical: 8,
  },
  tabContainer: {
    height: 70,
    top: 50,
    paddingTop: 10,
    flexDirection: 'row',
    paddingHorizontal: 15,
    backgroundColor: '#5783A8', // Background untuk tab
  },
  tabItem: {
    marginRight: 20,
  },
  tabText: {
    fontSize: 20,
    fontWeight: '300',
    color: '#ccc',
    paddingHorizontal: 10,
  },
  activeTabText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  genreList: {
    alignItems: 'center',
  },
  genreContainer: {
    margin: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  genreImage: {
    width: width * 0.25,
    height: width * 0.25,
    borderRadius: width * 0.25 / 2, 
    borderWidth: 2,
    borderColor: '#ddd',
  },
  genreText: {
    marginTop: 8,
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});

export default Explore;
