import os
from reportlab.pdfgen import canvas
from reportlab.lib.pagesizes import letter
from reportlab.lib.colors import red

def create_pdfs(input_file):
    # Check if the text file exists
    if not os.path.exists(input_file):
        print(f"Error: {input_file} not found.")
        return

    # Create an output directory so your folder isn't cluttered
    output_dir = "generated_pdfs"
    if not os.path.exists(output_dir):
        os.makedirs(output_dir)

    with open(input_file, 'r') as f:
        # Read lines and strip whitespace/newlines
        filenames = [line.strip() for line in f if line.strip()]

    for name in filenames:
        # Ensure the filename ends with .pdf
        pdf_name = name if name.lower().endswith(".pdf") else f"{name}.pdf"
        file_path = os.path.join(output_dir, pdf_name)

        # Initialize the PDF canvas
        c = canvas.Canvas(file_path, pagesize=letter)
        
        # Set up the font: Bold, Size 20, and Red color
        c.setFont("Helvetica-Bold", 20)
        c.setFillColor(red)

        # Draw the string in the center of the page
        # letter size is 612 x 792 points
        text = pdf_name + " ."
        c.drawCentredString(306, 396, text)

        # Save the specific PDF
        c.save()
        print(f"Created: {pdf_name}")

if __name__ == "__main__":
    create_pdfs("printdrawingslist.txt")