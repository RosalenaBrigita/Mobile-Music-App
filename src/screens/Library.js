import React, { Component } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, ScrollView } from 'react-native';

class Library extends Component {
  constructor(props) {
    super(props);
    this.state = {};
  }

  render() {
    return (
      <ScrollView style={styles.container}>
        {/* Header Section */}
        <Text style={styles.header}>Library</Text>

        {/* Buttons Section (Playlists, Songs, Albums) */}
        <View style={styles.buttonGroup}>
          <TouchableOpacity style={styles.buttonClicked}>
            <Text style={styles.buttonText}>Playlists</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>Songs</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>Albums</Text>
          </TouchableOpacity>
        </View>

        {/* Recent Activity Section */}
        <Text style={styles.recentActivity}>Recent Activity</Text>

        {/* Playlist Items */}
        <TouchableOpacity style={styles.playlistItem}>
          <Image
            source={require('../images/smile.jpg')}
            style={styles.playlistImage}
          />
          <View>
            <Text style={styles.playlistTitle}>Liked music</Text>
            <Text style={styles.playlistSubtitle}>Auto playlist</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.playlistItem}>
          <Image
            source={require('../images/cover.jpg')}
            style={styles.playlistImage}
          />
          <View>
            <Text style={styles.playlistTitle}>CBG</Text>
            <Text style={styles.playlistSubtitle}>Playlist . 114 tracks</Text>
          </View>
        </TouchableOpacity>
      </ScrollView>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 25,
    backgroundColor: '#fff',
  },
  header: {
    fontSize: 30,
    fontWeight: 'bold',
    marginBottom: 20,
    marginTop: 20,
  },
  buttonGroup: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  buttonClicked: {
    backgroundColor: '#5783A8',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20,
  },
  button: {
    backgroundColor: 'rgba(87, 131, 168, 0.51)',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  recentActivity: {
    fontSize: 18,
    marginBottom: 10,
    fontWeight: 'bold',
    color: 'gray',
  },
  playlistItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  playlistImage: {
    width: 60,
    height: 60,
    borderRadius: 10,
    marginRight: 15,
  },
  playlistTitle: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  playlistSubtitle: {
    fontSize: 14,
    color: 'gray',
  },
});

export default Library;
