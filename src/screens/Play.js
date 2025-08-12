import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, Dimensions, Modal } from 'react-native';
import { Video } from 'expo-av'; 
import FontAwesome from 'react-native-vector-icons/FontAwesome';

const { width, height } = Dimensions.get('window');

const Play = ({ navigation }) => {
  const [liked, setLiked] = useState(true);
  const [disliked, setDisliked] = useState(false);
  const [likeCount, setLikeCount] = useState(1782);
  const [dislikeCount, setDislikeCount] = useState(16);
  const [isSongSelected, setIsSongSelected] = useState(true);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false); // State to manage video play status
  const videoRef = useRef(null); // Reference to the video

  const toggleLike = () => {
    setLiked((prevLiked) => {
      const newLiked = !prevLiked;
      setLikeCount((count) => (newLiked ? count + 1 : count - 1));
      if (disliked && newLiked) {
        setDisliked(false);
        setDislikeCount((count) => count - 1);
      }
      return newLiked;
    });
  };

  const toggleDislike = () => {
    setDisliked((prevDisliked) => {
      const newDisliked = !prevDisliked;
      setDislikeCount((count) => (newDisliked ? count + 1 : count - 1));
      if (liked && newDisliked) {
        setLiked(false);
        setLikeCount((count) => count - 1);
      }
      return newDisliked;
    });
  };

  const handlePlayPause = () => {
    if (isSongSelected) {
      // If it's a song, just toggle the button image
      setIsVideoPlaying((prev) => !prev);
    } else {
      // If it's a video, toggle play/pause
      if (isVideoPlaying) {
        videoRef.current?.pauseAsync();
      } else {
        videoRef.current?.playAsync();
      }
      setIsVideoPlaying((prev) => !prev);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <FontAwesome name="chevron-down" size={24} color="black" />
        </TouchableOpacity>
        <View style={styles.buttonGroup}>
          <TouchableOpacity
            style={[styles.switchButton, isSongSelected ? styles.activeButton : styles.inactiveButton]}
            onPress={() => setIsSongSelected(true)}
          >
            <Text style={isSongSelected ? styles.activeText : styles.inactiveText}>Song</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.switchButton, !isSongSelected ? styles.activeButton : styles.inactiveButton]}
            onPress={() => setIsSongSelected(false)}
          >
            <Text style={!isSongSelected ? styles.activeText : styles.inactiveText}>Video</Text>
          </TouchableOpacity>
        </View>
      </View>
      {isSongSelected ? (
        <Image source={require('../images/lamour.jpg')} style={styles.songImage} />
      ) : (
        <View style={styles.videoContainer}>
          <Video
            ref={videoRef}
            source={require('../videos/lamour.mp4')}
            style={styles.video}
            resizeMode="contain"
            shouldPlay={isVideoPlaying}
            isLooping
            useNativeControls={false} // Disable native controls
          />
        </View>
      )}
      <Text style={styles.songTitle}>L’AMOUR DE MA VIE</Text>
      <Text style={styles.artistName}>Billie Eilish</Text>

      <View style={styles.likeSection}>
        <TouchableOpacity style={styles.likeButton} onPress={toggleLike}>
          <FontAwesome name={liked ? 'thumbs-up' : 'thumbs-o-up'} size={24} color={liked ? '#000' : '#808080'} />
          <Text style={styles.likeText}>{likeCount.toLocaleString()}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.dislikeButton} onPress={toggleDislike}>
          <FontAwesome name={disliked ? 'thumbs-down' : 'thumbs-o-down'} size={24} color={disliked ? '#000' : '#808080'} />
          <Text style={styles.dislikeText}>{dislikeCount.toLocaleString()}</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.progressBarContainer}>
        <Text style={styles.time}>0.02</Text>
        <View style={styles.progressBar} />
        <Text style={styles.time}>5.34</Text>
      </View>

      <View style={styles.mediaControls}>
        <FontAwesome name="backward" size={32} color="black" />
        <TouchableOpacity style={styles.playButton} onPress={handlePlayPause}>
          <Image source={isVideoPlaying ? require('../images/stop button.png') : require('../images/play button.png')} style={styles.playFrame} />
        </TouchableOpacity>
        <FontAwesome name="forward" size={32} color="black" />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 50,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: 10,
    width: '100%',
  },
  buttonGroup: {
    flexDirection: 'row',
  },
  switchButton: {
    padding: 10,
    borderRadius: 20,
    marginHorizontal: 5,
  },
  activeButton: {
    backgroundColor: '#b0c4de',
  },
  inactiveButton: {
    backgroundColor: '#e0e0e0',
  },
  activeText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  inactiveText: {
    color: 'gray',
  },
  songImage: {
    width: '100%',
    height: 300,
    borderRadius: 20,
    marginBottom: 20,
  },
  videoContainer: {
    width: '100%',
    height: 300,
    borderRadius: 20,
    marginBottom: 20,
    position: 'relative',
  },
  video: {
    backgroundColor: 'black',
    width: '100%',
    height: '100%',
    borderRadius: 20,
  },
  songTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 5,
    textAlign: 'center',
  },
  artistName: {
    fontSize: 18,
    color: 'gray',
    marginBottom: 20,
    textAlign: 'center',
  },
  likeSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '40%',
    marginBottom: 20,
    alignSelf: 'center',
  },
  likeButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dislikeButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  likeText: {
    marginLeft: 5,
  },
  dislikeText: {
    marginLeft: 5,
  },
  progressBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
    paddingHorizontal: 20,
  },
  time: {
    color: 'gray',
  },
  progressBar: {
    height: 5,
    backgroundColor: 'lightgray',
    width: '80%',
    borderRadius: 5,
  },
  mediaControls: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '60%',
    alignSelf: 'center',
    marginBottom: 50,
  },
  playButton: {
    padding: 10,
  },
  playFrame: {
    width: 50,
    height: 50,
  },
});

export default Play;
