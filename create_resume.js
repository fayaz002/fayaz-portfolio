import PDFDocument from 'pdfkit';
import fs from 'fs';

const doc = new PDFDocument({ margin: 40 });
doc.pipe(fs.createWriteStream('public/resume.pdf'));

// Colors
const primaryColor = '#7030A0'; // Purple from image
const textColor = '#000000';

// Title
doc.fillColor(primaryColor).fontSize(24).font('Helvetica-Bold')
   .text('MOHAMMED FAYAZ M', { align: 'center' });

doc.moveDown(0.5);

// Contact Info
doc.fillColor(textColor).fontSize(10).font('Helvetica')
   .text('Address: 2nd Street, Nethaji Nagar, Ennore, Chennai  Phone: +91 9363211481', { align: 'center' })
   .text('E-mail: fayazynku@gmail.com', { align: 'center' });

doc.moveDown(1);
doc.moveTo(40, doc.y).lineTo(550, doc.y).strokeColor('#cccccc').stroke();
doc.moveDown(1);

// Helper for section titles
function addSectionTitle(title) {
  doc.fillColor(primaryColor).fontSize(14).font('Helvetica-Bold').text(title);
  doc.moveDown(0.5);
  doc.fillColor(textColor).fontSize(11).font('Helvetica');
}

// Helper for horizontal line
function addLine() {
  doc.moveDown(0.5);
  doc.moveTo(40, doc.y).lineTo(550, doc.y).strokeColor('#cccccc').stroke();
  doc.moveDown(1);
}

// SUMMARY
addSectionTitle('SUMMARY');
doc.text('Detail-oriented and motivated Data Analyst candidate with a strong background in Excel and SQL. Skilled in data cleaning, data visualization, and extracting insights from data. Interested in using analytical skills to inform decision-making with data in a dynamic environment.', { align: 'justify' });
addLine();

// WORK EXPERIENCE
addSectionTitle('WORK EXPERIENCE');

// Exp 1
doc.font('Helvetica-Bold').text('Project Manager Intern', { continued: true });
doc.font('Helvetica-Bold').text('Currently Working', { align: 'right' });
doc.font('Helvetica').text('ZynKU');
doc.moveDown(0.2);
doc.text('- Leading cross-functional teams to deliver scalable solutions.');
doc.text('- Managing project timelines, requirements, and execution processes.');
doc.text('- Collaborating in a startup environment to build intelligent products.');
doc.moveDown(1);

// Exp 2
doc.font('Helvetica-Bold').text('Data Analyst', { continued: true });
doc.font('Helvetica-Bold').text('January', { align: 'right' });
doc.font('Helvetica').text('Analytics Career Connect');
doc.moveDown(0.2);
doc.text('- Learned and implemented real-world Data Analytics projects.');
doc.text('- Analyzed sales records to identify business trends.');
doc.text('- Created interactive dashboards using Pivot Tables and charts.');
doc.text('- Extracted insights and provided key takeaways on how to increase performance.');
addLine();

// SKILLS
addSectionTitle('SKILLS');
const currentY = doc.y;
doc.text('- Excel\n- Python\n- SQL', 40, currentY);
doc.text('- Strong Communication Skills\n- Power BI\n- Problem Solving', 250, currentY);
doc.moveDown(4); // Adjust Y back down manually after columns
addLine();

// EDUCATION
addSectionTitle('EDUCATION');
doc.font('Helvetica-Bold').text('Bachelor of Computer Science in Engineering', { continued: true });
doc.font('Helvetica-Bold').text('Aug 2022 - May 2026', { align: 'right' });
doc.font('Helvetica').text('Hindustan Institute of Technology and Science.');
doc.text('- Specialization in Artificial Intelligence and Data Science.');
doc.text('- CGPA: 8.2 (up to 7th semester).');
doc.moveDown(1);

doc.font('Helvetica-Bold').text('High school', { continued: true });
doc.font('Helvetica-Bold').text('Jul 2021 - May 2022', { align: 'right' });
doc.font('Helvetica').text('Dharam Hinduja Matriculation Higher Secondary School.');
doc.text('- Percentage: 79.16%.');
addLine();

// ADDITIONAL INFORMATION
addSectionTitle('ADDITIONAL INFORMATION');
doc.text('- Technical Tools : MS Excel, SQL, Power BI, GitHub, Basic Python.');
doc.text('- Languages : English, Tamil and Hindi.');
doc.text('- Soft Skills : Analytical Thinking, Problem Solving, Attention to Detail.');

doc.end();
console.log('PDF generated successfully!');
