package com.example.airline.service;

import com.example.airline.model.Booking;
import com.lowagie.text.Document;
import com.lowagie.text.FontFactory;
import com.lowagie.text.Paragraph;
import com.lowagie.text.pdf.PdfWriter;
import jakarta.mail.internet.MimeMessage;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.io.ByteArrayResource;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;

import java.io.ByteArrayOutputStream;
import java.awt.Color;

@Service
public class EmailService {

    @Autowired
    private JavaMailSender mailSender;

    public void sendETicket(Booking booking) {
        try {
            MimeMessage message = mailSender.createMimeMessage();
            // 'true' means this email will contain an attachment!
            MimeMessageHelper helper = new MimeMessageHelper(message, true);

            helper.setTo(booking.getPassengerEmail());
            helper.setSubject("✈️ Your SkyBooker E-Ticket Confirmed!");

            // 1. The Email Body (HTML)
            String htmlBody = "<h2>Your Flight is Confirmed!</h2>"
                    + "<p>Dear " + booking.getPassengerName() + ",</p>"
                    + "<p>Thank you for booking with SkyBooker. Please find your E-Ticket attached as a PDF.</p>";
            helper.setText(htmlBody, true);

            // 2. Generate the PDF Document in memory
            ByteArrayOutputStream pdfStream = new ByteArrayOutputStream();
            Document document = new Document();
            PdfWriter.getInstance(document, pdfStream);

            document.open();

            // Add Title
            Paragraph title = new Paragraph("SKYBOOKER E-TICKET", FontFactory.getFont(FontFactory.HELVETICA_BOLD, 20, Color.decode("#ec5b24")));
            title.setAlignment(Paragraph.ALIGN_CENTER);
            document.add(title);
            document.add(new Paragraph(" ")); // Blank line

            // Add Details
            document.add(new Paragraph("Passenger Name: " + booking.getPassengerName()));
            document.add(new Paragraph("Email: " + booking.getPassengerEmail()));
            document.add(new Paragraph("Phone: " + booking.getPassengerPhone()));
            document.add(new Paragraph("---------------------------------------------------------"));
            document.add(new Paragraph("Flight: " + booking.getFlight().getAirlineName() + " (" + booking.getFlight().getFlightNumber() + ")"));
            document.add(new Paragraph("Route: " + booking.getFlight().getSource() + " ⟶ " + booking.getFlight().getDestination()));
            document.add(new Paragraph("Departure Time: " + booking.getFlight().getDepartureTime().toString()));
            document.add(new Paragraph("Seat Number: " + booking.getSeatNumber(), FontFactory.getFont(FontFactory.HELVETICA_BOLD, 14)));
            document.add(new Paragraph("Total Paid: Rs. " + booking.getAmountPaid()));
            document.add(new Paragraph("---------------------------------------------------------"));
            document.add(new Paragraph("Have a safe and wonderful journey!", FontFactory.getFont(FontFactory.HELVETICA_OBLIQUE, 12)));

            document.close();

            // 3. Attach the PDF to the email
            ByteArrayResource pdfAttachment = new ByteArrayResource(pdfStream.toByteArray());
            helper.addAttachment("SkyBooker_Ticket_" + booking.getId() + ".pdf", pdfAttachment);

            // 4. Send it!
            mailSender.send(message);
            System.out.println("✅ E-Ticket & PDF successfully sent to " + booking.getPassengerEmail());

        } catch (Exception e) {
            System.err.println("❌ Failed to send email or generate PDF: " + e.getMessage());
            e.printStackTrace();
        }
    }
}