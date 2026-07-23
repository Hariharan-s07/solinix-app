import React from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, useWindowDimensions } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { colors } from '../src/theme/colors';
import { spacing, borderRadius } from '../src/theme/spacing';
import { typography } from '../src/theme/typography';
import { SectionTitle } from '../src/components/SectionTitle';
import { Card } from '../src/components/Card';
import { GradientButton } from '../src/components/GradientButton';
import { Ionicons } from '@expo/vector-icons';

const schema = yup.object().shape({
  name: yup.string().required('Name is required'),
  email: yup.string().email('Invalid email').required('Email is required'),
  phone: yup.string().required('Phone is required'),
  subject: yup.string().required('Subject is required'),
  message: yup.string().required('Message is required'),
});

export default function ContactScreen() {
  const { width } = useWindowDimensions();
  const isTablet = width > 768;
  const isDesktop = width >= 1024;
  
  const { control, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema)
  });

  const onSubmit = (data: any) => {
    console.log(data);
    alert('Message Sent Successfully!');
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.maxWidthContainer}>
        <SectionTitle title="Get In Touch" subtitle="CONTACT US" align="center" />
        <Text style={styles.description}>
          Have a project in mind or want to learn more about our products? We'd love to hear from you.
        </Text>
        
        <View style={[styles.mainLayout, isTablet && { flexDirection: 'row', gap: spacing.xxl }]}>
          {/* Contact Info */}
          <View style={[styles.infoSection, isTablet && { flex: 1 }]}>
            <Card style={styles.infoCard}>
              <View style={styles.infoRow}>
                <Ionicons name="location" size={24} color={colors.secondary} />
                <View style={styles.infoTextContainer}>
                  <Text style={styles.infoTitle}>Our Office</Text>
                  <Text style={styles.infoText}>123 Tech Park, Innovation Valley, CA 94043</Text>
                </View>
              </View>
              
              <View style={styles.infoRow}>
                <Ionicons name="mail" size={24} color={colors.secondary} />
                <View style={styles.infoTextContainer}>
                  <Text style={styles.infoTitle}>Email Us</Text>
                  <Text style={styles.infoText}>hello@solinix.com</Text>
                </View>
              </View>
              
              <View style={styles.infoRow}>
                <Ionicons name="call" size={24} color={colors.secondary} />
                <View style={styles.infoTextContainer}>
                  <Text style={styles.infoTitle}>Call Us</Text>
                  <Text style={styles.infoText}>+1 (555) 123-4567</Text>
                </View>
              </View>
            </Card>
          </View>
          
          {/* Contact Form */}
          <View style={[styles.formSection, isTablet && { flex: 1.5 }]}>
            <Card style={styles.formCard}>
              <Text style={styles.formTitle}>Send us a Message</Text>
              
              <Controller
                control={control}
                name="name"
                render={({ field: { onChange, onBlur, value } }) => (
                  <TextInput
                    style={[styles.input, errors.name && styles.inputError]}
                    onBlur={onBlur}
                    onChangeText={onChange}
                    value={value}
                    placeholder="Your Name"
                  />
                )}
              />
              {errors.name && <Text style={styles.errorText}>{errors.name.message as string}</Text>}
              
              <Controller
                control={control}
                name="email"
                render={({ field: { onChange, onBlur, value } }) => (
                  <TextInput
                    style={[styles.input, errors.email && styles.inputError]}
                    onBlur={onBlur}
                    onChangeText={onChange}
                    value={value}
                    placeholder="Your Email"
                    keyboardType="email-address"
                    autoCapitalize="none"
                  />
                )}
              />
              {errors.email && <Text style={styles.errorText}>{errors.email.message as string}</Text>}
              
              <Controller
                control={control}
                name="message"
                render={({ field: { onChange, onBlur, value } }) => (
                  <TextInput
                    style={[styles.input, styles.textArea, errors.message && styles.inputError]}
                    onBlur={onBlur}
                    onChangeText={onChange}
                    value={value}
                    placeholder="Your Message"
                    multiline
                    numberOfLines={4}
                    textAlignVertical="top"
                  />
                )}
              />
              {errors.message && <Text style={styles.errorText}>{errors.message.message as string}</Text>}
              
              <GradientButton 
                title="Send Message" 
                onPress={handleSubmit(onSubmit)} 
                style={styles.submitBtn} 
              />
            </Card>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: spacing.xl,
    paddingBottom: spacing.xxxl,
  },
  maxWidthContainer: {
    maxWidth: 1200,
    width: '100%',
    alignSelf: 'center',
  },
  description: {
    ...typography.body,
    textAlign: 'center',
    marginBottom: spacing.xxl,
    maxWidth: 800,
    alignSelf: 'center',
  },
  mainLayout: {
    width: '100%',
  },
  infoSection: {
    marginBottom: spacing.xl,
  },
  infoCard: {
    padding: spacing.xl,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: spacing.l,
  },
  infoTextContainer: {
    marginLeft: spacing.m,
    flex: 1,
  },
  infoTitle: {
    ...typography.title,
    fontSize: 16,
    marginBottom: spacing.xs,
  },
  infoText: {
    ...typography.body,
    fontSize: 15,
  },
  formSection: {
    marginBottom: spacing.xl,
  },
  formCard: {
    padding: spacing.xl,
  },
  formTitle: {
    ...typography.title,
    fontSize: 22,
    marginBottom: spacing.l,
  },
  input: {
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: borderRadius.small,
    padding: spacing.m,
    marginBottom: spacing.s,
    ...typography.body,
    fontSize: 15,
  },
  inputError: {
    borderColor: colors.error,
  },
  textArea: {
    height: 120,
  },
  errorText: {
    ...typography.caption,
    color: colors.error,
    marginBottom: spacing.m,
  },
  submitBtn: {
    marginTop: spacing.m,
  }
});
