import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';

interface ROIResultsRequest {
  email: string;
  name?: string;
  company?: string;
  position?: string;
  industry?: string;
  input: {
    useCase: string;
    package?: string;
    numEmployees: number;
    hourlyWage: number;
    weeklyHours: number;
    setupCost: number;
    monthlyCost: number;
    timeframMonths: number;
    rampUpMonths: number;
    priority?: string;
  };
  results: {
    weeklySavings: number;
    totalSavings: number;
    totalInvestment: number;
    netBenefit: number;
    roiPercent: number;
    amortizationMonths: number;
    productiveWeeks: number;
  };
}

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('de-DE', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

function getUseCaseLabel(useCase: string): string {
  const labels: Record<string, string> = {
    knowledge: 'Wissenssicherung',
    requests: 'Technische Anfragen und Änderungsanträge',
    research: 'Recherche: Patente, Normen, Markt',
    documentation: 'Berichte und Dokumentation',
    custom: 'Eigene Werte',
  };
  return labels[useCase] || useCase;
}

function createEmailHTML(data: ROIResultsRequest): string {
  const { name, input, results } = data;
  const greeting = name ? `Hallo ${name}` : 'Hallo';

  return `
    <!DOCTYPE html>
    <html lang="de">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Ihr KI-ROI-Ergebnis</title>
    </head>
    <body style="margin: 0; padding: 0; font-family: 'Inter', Arial, sans-serif; background-color: #faf9f7;">
      <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #faf9f7; padding: 40px 20px;">
        <tr>
          <td align="center">
            <table width="600" cellpadding="0" cellspacing="0" style="background-color: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">

              <!-- Header -->
              <tr>
                <td style="background: linear-gradient(135deg, #071013, #1a1f23); padding: 40px 30px; text-align: center;">
                  <h1 style="color: #ffffff; font-size: 32px; margin: 0 0 10px 0; font-weight: bold;">
                    Ihr <span style="color: #f90093;">KI-Potenzial</span>
                  </h1>
                  <p style="color: #d1d5db; font-size: 16px; margin: 0;">
                    Hier ist Ihre persönliche ROI-Berechnung
                  </p>
                </td>
              </tr>

              <!-- Main Result -->
              <tr>
                <td style="padding: 40px 30px; text-align: center; background: linear-gradient(to bottom, #f3f4f6, #ffffff);">
                  <p style="color: #6b7280; font-size: 14px; margin: 0 0 10px 0; text-transform: uppercase; letter-spacing: 1px;">
                    Netto-Nutzen im Betrachtungszeitraum
                  </p>
                  <p style="color: #f90093; font-size: 56px; font-weight: bold; margin: 0 0 10px 0; line-height: 1;">
                    ${results.netBenefit >= 0 ? '+' : ''}${formatCurrency(results.netBenefit)}
                  </p>
                  <p style="color: #6b7280; font-size: 14px; margin: 0;">
                    über ${input.timeframMonths} Monate, nach Abzug aller Kosten
                  </p>
                </td>
              </tr>

              <!-- Breakdown -->
              <tr>
                <td style="padding: 0 30px 40px 30px;">
                  <table width="100%" cellpadding="0" cellspacing="0">
                    <tr>
                      <td width="33%" style="padding: 20px; text-align: center; border-right: 1px solid #e5e7eb;">
                        <p style="color: #071013; font-size: 28px; font-weight: bold; margin: 0 0 5px 0;">
                          ${formatCurrency(results.weeklySavings)}
                        </p>
                        <p style="color: #6b7280; font-size: 12px; margin: 0;">Einsparung/Woche</p>
                      </td>
                      <td width="33%" style="padding: 20px; text-align: center; border-right: 1px solid #e5e7eb;">
                        <p style="color: #071013; font-size: 28px; font-weight: bold; margin: 0 0 5px 0;">
                          ${results.roiPercent >= 0 ? '+' : ''}${results.roiPercent}%
                        </p>
                        <p style="color: #6b7280; font-size: 12px; margin: 0;">Return on Investment</p>
                      </td>
                      <td width="33%" style="padding: 20px; text-align: center;">
                        <p style="color: #071013; font-size: 28px; font-weight: bold; margin: 0 0 5px 0;">
                          ${results.amortizationMonths < 999 ? results.amortizationMonths : '∞'}
                        </p>
                        <p style="color: #6b7280; font-size: 12px; margin: 0;">Monate bis Amortisation</p>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>

              <!-- Personalization -->
              <tr>
                <td style="padding: 0 30px 40px 30px;">
                  <div style="background-color: #f9fafb; border-left: 4px solid #f90093; padding: 20px; border-radius: 4px;">
                    <p style="color: #071013; font-size: 14px; font-weight: bold; margin: 0 0 10px 0;">
                      Basierend auf Ihren Angaben:
                    </p>
                    <ul style="color: #6b7280; font-size: 14px; margin: 0; padding-left: 20px;">
                      <li style="margin-bottom: 8px;">${input.numEmployees} Mitarbeiter im Unternehmen</li>
                      <li style="margin-bottom: 8px;">Use Case: ${getUseCaseLabel(input.useCase)}</li>
                      <li>Durchschnittlicher Stundenlohn: ${formatCurrency(input.hourlyWage)}</li>
                    </ul>
                  </div>
                </td>
              </tr>

              <!-- CTA -->
              <tr>
                <td style="padding: 0 30px 40px 30px; text-align: center;">
                  <p style="color: #071013; font-size: 16px; margin: 0 0 20px 0;">
                    Möchten Sie besprechen, wie wir das umsetzen?
                  </p>
                  <a href="mailto:info@aimation.de?subject=Erstgespr%C3%A4ch%20zur%20ROI-Berechnung" style="display: inline-block; background: linear-gradient(135deg, #f90093, #ff4ecd); color: #ffffff; text-decoration: none; padding: 16px 32px; border-radius: 6px; font-weight: bold; font-size: 16px;">
                    Kostenloses Erstgespräch anfragen
                  </a>
                  <p style="color: #9ca3af; font-size: 12px; margin: 15px 0 0 0;">
                    30 Minuten, unverbindlich. Den Termin stimmen wir per E-Mail ab.
                  </p>
                </td>
              </tr>

              <!-- Footer -->
              <tr>
                <td style="background-color: #f9fafb; padding: 30px; text-align: center; border-top: 1px solid #e5e7eb;">
                  <p style="color: #071013; font-size: 18px; font-weight: bold; margin: 0 0 10px 0;">
                    AI<span style="color: #c2007a;">.</span>mation
                  </p>
                  <p style="color: #6b7280; font-size: 12px; margin: 0 0 15px 0;">
                    Automatisierung mit Intelligenz
                  </p>
                  <p style="color: #9ca3af; font-size: 11px; margin: 0;">
                    Diese E-Mail wurde automatisch generiert, weil Sie den KI-ROI-Rechner auf unserer Website genutzt haben.
                  </p>
                </td>
              </tr>

            </table>
          </td>
        </tr>
      </table>
    </body>
    </html>
  `;
}

export async function POST(request: NextRequest) {
  try {
    const data: ROIResultsRequest = await request.json();

    // Validate required fields
    if (!data.email || !data.input || !data.results) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Check if API key is configured
    if (!process.env.RESEND_API_KEY) {
      console.error('RESEND_API_KEY not configured');
      return NextResponse.json(
        { error: 'Email service not configured' },
        { status: 500 }
      );
    }

    // Initialize Resend with API key
    const resend = new Resend(process.env.RESEND_API_KEY);

    // Send email using Resend
    const emailHtml = createEmailHTML(data);

    const emailResult = await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL || 'noreply@ai-mation.de',
      to: data.email,
      subject: `Ihre ROI-Berechnung: ${data.results.netBenefit >= 0 ? '+' : ''}${formatCurrency(data.results.netBenefit)} Netto-Nutzen`,
      html: emailHtml,
    });

    // The provider returns delivery rejections in `error` without throwing.
    // Do not show a success state or notify the owner when no email was accepted.
    if (emailResult.error || !emailResult.data?.id) {
      console.error('ROI email was not accepted by the email provider');
      return NextResponse.json(
        { error: 'Die E-Mail konnte nicht versendet werden. Bitte versuchen Sie es erneut.' },
        { status: 502 }
      );
    }

    // Also send a copy to the business owner (optional)
    if (process.env.RESEND_TO_EMAIL) {
      await resend.emails.send({
        from: process.env.RESEND_FROM_EMAIL || 'noreply@ai-mation.de',
        to: process.env.RESEND_TO_EMAIL,
        subject: `Neuer ROI-Rechner Lead: ${data.email}`,
        html: `
          <h2>Neuer Lead vom ROI-Rechner</h2>
          <p><strong>E-Mail:</strong> ${data.email}</p>
          <p><strong>Name:</strong> ${data.name || 'Nicht angegeben'}</p>
          <p><strong>Mitarbeiter:</strong> ${data.input.numEmployees}</p>
          <p><strong>Use Case:</strong> ${getUseCaseLabel(data.input.useCase)}</p>
          <p><strong>Netto-Nutzen:</strong> ${formatCurrency(data.results.netBenefit)}</p>
        `,
      });
    }

    return NextResponse.json({
      success: true,
      emailId: emailResult.data?.id,
    });

  } catch (error) {
    console.error('Error sending email:', error);
    return NextResponse.json(
      { error: 'Failed to send email', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}
