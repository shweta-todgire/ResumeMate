import React from "react";
import { Page, Text, Document, View, Image, StyleSheet } from "@react-pdf/renderer";


const styles = StyleSheet.create({
  page: { padding: 30, fontSize: 12, fontFamily: "Times-Roman" },
  header: { marginBottom: 20 },
  name: { fontSize: 20, fontWeight: "bold" },
  logo: { width: 50, height: 50, marginBottom: 10 },
  paragraph: { marginBottom: 10, lineHeight: 1.5 },
  signature: { marginTop: 30, height: 40 }
});

export default function CoverLetterPDF({ form, content }) {
  return (
    <Document>
      <Page style={styles.page}>
        <View style={styles.header}>
          {form.logo && <Image src={URL.createObjectURL(form.logo)} style={styles.logo} />}
          <Text style={styles.name}>{form.name}</Text>
          <Text>{form.phone} | {form.email}</Text>
          {form.linkedin && <Text>{form.linkedin}</Text>}
          <Text>{form.date}</Text>
          <Text>{form.manager || "Hiring Manager"}</Text>
          <Text>{form.company}</Text>
        </View>

        <Text style={styles.paragraph}>{content}</Text>

        <Text>Sincerely,</Text>
        {form.signature && <Image src={URL.createObjectURL(form.signature)} style={styles.signature} />}
        <Text>{form.name}</Text>
      </Page>
    </Document>
  );
}