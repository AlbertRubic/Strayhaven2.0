import React from 'react';
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  Image,
  StyleSheet,
  Dimensions,
  ImageBackground,
} from 'react-native';

const { width } = Dimensions.get('window');

const About = () => {
 const teamMembers = [
  {
    name: 'Matthew Dominic Pebenito',
    role: 'Project Leader',
    bio: 'Oversees the development of Stray Haven and ensures project milestones are met effectively.',
    image: require('./matt.jpg'),
  },
  {
    name: 'Albert Jr. Bandol',
    role: 'Hardware Engineer',
    bio: 'Responsible for the circuitry and hardware integration of the automated feeder and sensor systems.',
    image: require('./ALBERT.png'),
  },
  {
    name: 'Avril Justin Payapag',
    role: 'Documentation & Research',
    bio: 'Prepares research materials and documentation for Stray Haven’s technical and social aspects.',
    image: require('./AVRIL.jpg'),
  },
  {
    name: 'Cherry Dublin',
    role: 'Documentation & Research',
    bio: 'Prepares research materials and documentation for Stray Haven’s technical and social aspects.',
    image: require('./CHERRY.jpg'),
  },
];


  const [expandedMembers, setExpandedMembers] = React.useState({});

  const toggleBio = (name) => {
    setExpandedMembers((prev) => ({
      ...prev,
      [name]: !prev[name],
    }));
  };

  return (
    <View style={styles.gradientBackground}>
      <SafeAreaView style={styles.container}>
        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.headerTitle}>🐾 About Us 🐾</Text>
            <Text style={styles.headerSubtitle}>
              Learn more about Stray Haven and the team behind it
            </Text>
          </View>

          {/* Project Description */}
          <View style={styles.projectSection}>
            <Text style={styles.projectDescription}>
  <Text style={{ fontWeight: 'bold' }}>Stray Haven</Text> is a smart shelter designed
  to provide food, water, and safe resting spaces for stray animals in Brgy. San Jose Area 1. 🐶🐱{"\n\n"}
  It features an automated feeding system powered by plastic bottle donations — 
  promoting both animal welfare and environmental sustainability within the community.{"\n\n"}
  The shelter automatically dispenses food when a person inserts a plastic bottle into the machine, 
  encouraging community participation in recycling. It also includes motion-activated lighting 
  to provide comfort and visibility for animals at night, as well as a protective roof structure 
  that offers safety during bad weather.{"\n\n"}
  Through this project, the team aims to reduce hunger and exposure among stray animals while 
  inspiring residents to engage in responsible and eco-friendly actions that benefit both the environment 
  and the local stray population.
</Text>

          </View>

          {/* Divider */}
          <Text style={styles.pawDivider}>🐾 🐕 🐾 🐈 🐾</Text>

         {/* Team Section */}
<View style={styles.teamSection}>
  <Text style={styles.teamHeader}>🐕 Meet the Team 🐈</Text>
  {teamMembers.map((member, index) => (
    <View key={index} style={styles.member}>
      <Image source={member.image} style={styles.memberImage} />


      <Text style={styles.memberName}>{member.name}</Text>
      <Text style={styles.memberRole}>{member.role}</Text>

      {expandedMembers[member.name] && (
        <Text style={styles.memberBio}>{member.bio}</Text>
      )}

      <Text
        style={styles.toggleText}
        onPress={() => toggleBio(member.name)}
      >
        {expandedMembers[member.name] ? 'Read Less' : 'Read More'}
      </Text>
    </View>
  ))}
</View>


          {/* Footer */}
          <View style={styles.footer}>
            <Text style={styles.footerText}>
              🐾 Together, we make a paw-sitive impact! 🐾
            </Text>
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  gradientBackground: {
    flex: 1,
    backgroundColor: '#AEEEEE',
  },
  container: {
    flex: 1,
  },
  header: {
    backgroundColor: '#87CEEB',
    padding: 20,
    alignItems: 'center',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    elevation: 4,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 5,
  },
  headerSubtitle: {
    fontSize: 16,
    color: 'white',
    textAlign: 'center',
  },
  projectSection: {
    backgroundColor: 'white',
    margin: 15,
    padding: 15,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#87CEEB',
    elevation: 2,
  },
  projectDescription: {
    fontSize: 15,
    lineHeight: 22,
    color: '#333',
    textAlign: 'justify',
  },
  pawDivider: {
    textAlign: 'center',
    fontSize: 18,
    marginVertical: 8,
  },
  teamSection: {
    padding: 10,
    paddingBottom: 30,
  },
  teamHeader: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#007bff',
    marginBottom: 10,
    textAlign: 'center',
  },
  member: {
  backgroundColor: 'white',
  borderRadius: 12,
  padding: 15,
  marginBottom: 20,
  alignItems: 'center', // center items vertically
  borderWidth: 1,
  borderColor: '#d0eafc',
  elevation: 3,
},

memberImage: {
  width: 100,
  height: 100,
  borderRadius: 50,
  marginBottom: 10,
},

memberName: {
  fontSize: 18,
  fontWeight: 'bold',
  color: '#007bff',
  marginBottom: 4,
  textAlign: 'center',
},

memberRole: {
  fontSize: 15,
  fontWeight: '600',
  color: '#333',
  marginBottom: 8,
  textAlign: 'center',
},

memberBio: {
  fontSize: 14,
  lineHeight: 20,
  color: '#666',
  marginBottom: 8,
  textAlign: 'center',
  paddingHorizontal: 10,
},

toggleText: {
  fontSize: 14,
  color: '#007bff',
  fontWeight: '500',
  textAlign: 'center',
},

  toggleText: {
    fontSize: 14,
    color: '#007bff',
    fontWeight: '500',
  },
  footer: {
    alignItems: 'center',
    paddingBottom: 20,
  },
  footerText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#444',
  },
});

export default About;
