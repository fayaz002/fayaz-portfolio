from fpdf import FPDF

class ResumePDF(FPDF):
    def header(self):
        self.set_font('helvetica', 'B', 24)
        self.set_text_color(112, 48, 160) # Purple color like the image
        self.cell(0, 10, 'MOHAMMED FAYAZ M', border=False, align='C', fill=False)
        self.ln(10)
        
        self.set_font('helvetica', '', 10)
        self.set_text_color(0, 0, 0)
        self.cell(0, 5, 'Address: 2nd Street, Nethaji Nagar, Ennore, Chennai  Phone: +91 9363211481', border=False, align='C')
        self.ln(5)
        self.cell(0, 5, 'E-mail: fayazynku@gmail.com', border=False, align='C')
        self.ln(10)
        self.set_draw_color(200, 200, 200)
        self.line(10, self.get_y(), 200, self.get_y())
        self.ln(5)

    def section_title(self, title):
        self.set_font('helvetica', 'B', 14)
        self.set_text_color(112, 48, 160)
        self.cell(0, 10, title, ln=True)
        self.set_text_color(0, 0, 0)
        self.set_font('helvetica', '', 11)

    def chapter_body(self, text):
        self.multi_cell(0, 6, text)
        self.ln(5)
        self.set_draw_color(200, 200, 200)
        self.line(10, self.get_y(), 200, self.get_y())
        self.ln(5)

pdf = ResumePDF()
pdf.add_page()
pdf.set_auto_page_break(auto=True, margin=15)

# SUMMARY
pdf.section_title('SUMMARY')
pdf.chapter_body('Detail-oriented and motivated Data Analyst candidate with a strong background in Excel and SQL. Skilled in data cleaning, data visualization, and extracting insights from data. Interested in using analytical skills to inform decision-making with data in a dynamic environment.')

# WORK EXPERIENCE
pdf.section_title('WORK EXPERIENCE')

# Experience 1
pdf.set_font('helvetica', 'B', 11)
pdf.cell(100, 6, 'Project Manager Intern', ln=False)
pdf.set_font('helvetica', 'B', 10)
pdf.cell(0, 6, 'Currently Working', ln=True, align='R')
pdf.set_font('helvetica', '', 11)
pdf.cell(0, 6, 'ZynKU', ln=True)
pdf.set_font('helvetica', '', 11)
pdf.multi_cell(0, 6, '- Leading cross-functional teams to deliver scalable solutions.\n- Managing project timelines, requirements, and execution processes.\n- Collaborating in a startup environment to build intelligent products.')
pdf.ln(3)

# Experience 2
pdf.set_font('helvetica', 'B', 11)
pdf.cell(100, 6, 'Data Analyst', ln=False)
pdf.set_font('helvetica', 'B', 10)
pdf.cell(0, 6, 'January', ln=True, align='R')
pdf.set_font('helvetica', '', 11)
pdf.cell(0, 6, 'Analytics Career Connect', ln=True)
pdf.set_font('helvetica', '', 11)
pdf.multi_cell(0, 6, '- Learned and implemented real-world Data Analytics projects.\n- Analyzed sales records to identify business trends.\n- Created interactive dashboards using Pivot Tables and charts.\n- Extracted insights and provided key takeaways on how to increase performance.')
pdf.ln(5)

pdf.set_draw_color(200, 200, 200)
pdf.line(10, pdf.get_y(), 200, pdf.get_y())
pdf.ln(5)

# SKILLS
pdf.section_title('SKILLS')
pdf.set_font('helvetica', '', 11)
pdf.cell(90, 6, '- Excel', ln=False)
pdf.cell(90, 6, '- Python', ln=True)
pdf.cell(90, 6, '- SQL', ln=False)
pdf.cell(90, 6, '- Strong Communication Skills', ln=True)
pdf.cell(90, 6, '- Power BI', ln=False)
pdf.cell(90, 6, '- Problem Solving', ln=True)
pdf.ln(3)
pdf.set_draw_color(200, 200, 200)
pdf.line(10, pdf.get_y(), 200, pdf.get_y())
pdf.ln(5)

# EDUCATION
pdf.section_title('EDUCATION')
pdf.set_font('helvetica', 'B', 11)
pdf.cell(100, 6, 'Bachelor of Computer Science in Engineering', ln=False)
pdf.set_font('helvetica', 'B', 10)
pdf.cell(0, 6, 'Aug 2022 - May 2026', ln=True, align='R')
pdf.set_font('helvetica', '', 11)
pdf.cell(0, 6, 'Hindustan Institute of Technology and Science.', ln=True)
pdf.multi_cell(0, 6, '- Specialization in Artificial Intelligence and Data Science.\n- CGPA: 8.2 (up to 7th semester).')
pdf.ln(3)

pdf.set_font('helvetica', 'B', 11)
pdf.cell(100, 6, 'High school', ln=False)
pdf.set_font('helvetica', 'B', 10)
pdf.cell(0, 6, 'Jul 2021 - May 2022', ln=True, align='R')
pdf.set_font('helvetica', '', 11)
pdf.cell(0, 6, 'Dharam Hinduja Matriculation Higher Secondary School.', ln=True)
pdf.multi_cell(0, 6, '- Percentage: 79.16%.')
pdf.ln(5)

pdf.set_draw_color(200, 200, 200)
pdf.line(10, pdf.get_y(), 200, pdf.get_y())
pdf.ln(5)

# ADDITIONAL INFORMATION
pdf.section_title('ADDITIONAL INFORMATION')
pdf.set_font('helvetica', '', 11)
pdf.multi_cell(0, 6, '- Technical Tools : MS Excel, SQL, Power BI, GitHub, Basic Python.\n- Languages : English, Tamil and Hindi.\n- Soft Skills : Analytical Thinking, Problem Solving, Attention to Detail.')

pdf.output('public/resume.pdf')
print("PDF created successfully!")
