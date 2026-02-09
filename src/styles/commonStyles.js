import {StyleSheet} from 'react-native';

export const colors = {
  primary: '#007AFF',
  danger: '#FF3B30',
  white: '#fff',
  black: '#000000',
  background: '#f5f5f5',
  textDark: '#333',
  textLight: '#666',
  border: '#ddd',
  gray: 'gray',
  green:'#6CC51D',
  greenLight1:'#EBFFD7',
  greenLight:'rgba(235,255,215,0.4)',
};

export const commonStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  screenContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.background,
    padding: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: colors.textDark,
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: colors.textLight,
    marginBottom: 40,
    textAlign: 'center',
  },
  screenTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.textDark,
    marginBottom: 10,
  },
  screenText: {
    fontSize: 16,
    color: colors.textLight,
  },
  input: {
    backgroundColor: colors.white,
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    fontSize: 16,
    borderWidth: 1,
    borderColor: colors.border,
  },
  button: {
    backgroundColor: colors.primary,
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
  logoutButton: {
    backgroundColor: colors.danger,
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 30,
    minWidth: 150,
  },
});