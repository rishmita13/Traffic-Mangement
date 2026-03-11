'use server';
/**
 * @fileOverview A Genkit flow to generate concise, human-readable summaries of emergency vehicle green corridor incidents.
 *
 * - summarizeGreenCorridorIncident - A function that handles the incident summary generation process.
 * - GreenCorridorIncidentSummaryInput - The input type for the summarizeGreenCorridorIncident function.
 * - GreenCorridorIncidentSummaryOutput - The return type for the summarizeGreenCorridorIncident function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GreenCorridorIncidentSummaryInputSchema = z.object({
  incidentId: z.string().describe('Unique identifier for the green corridor incident.'),
  emergencyVehicleType: z.enum(['Ambulance', 'Fire Truck', 'Police'])
    .describe('Type of emergency vehicle involved in the incident.'),
  routeEntered: z.boolean()
    .describe('Whether the emergency vehicle driver entered their route into the system.'),
  clearanceStatus: z.enum(['Fully Cleared', 'Partially Cleared', 'Not Cleared'])
    .describe('Status of the lane clearance.'),
  clearanceDurationSeconds: z.number().optional()
    .describe('Duration in seconds it took to clear the lane, if applicable.'),
  violations: z.array(z.object({
    vehicleNumberPlate: z.string().describe('Number plate of the violating vehicle.'),
    imageEvidenceUri: z.string()
      .describe(
        "A photo of the violation, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
      ),
    violationLocation: z.string().describe('Location where the violation occurred.'),
    violationTimestamp: z.string().describe('Timestamp of the violation in ISO format.'),
  })).optional().describe('List of detected violations during the incident.'),
});
export type GreenCorridorIncidentSummaryInput = z.infer<typeof GreenCorridorIncidentSummaryInputSchema>;

const GreenCorridorIncidentSummaryOutputSchema = z.string()
  .describe('A concise, human-readable summary of the green corridor incident.');
export type GreenCorridorIncidentSummaryOutput = z.infer<typeof GreenCorridorIncidentSummaryOutputSchema>;

export async function summarizeGreenCorridorIncident(
  input: GreenCorridorIncidentSummaryInput
): Promise<GreenCorridorIncidentSummaryOutput> {
  return greenCorridorIncidentSummaryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'greenCorridorIncidentSummaryPrompt',
  input: { schema: GreenCorridorIncidentSummaryInputSchema },
  output: { schema: GreenCorridorIncidentSummaryOutputSchema },
  prompt: `Generate a concise, human-readable summary for a green corridor incident. Focus on the emergency vehicle type, clearance status, and any violations.

Incident ID: {{{incidentId}}}
Emergency Vehicle Type: {{{emergencyVehicleType}}}
Route Entered by Driver: {{{routeEntered}}}
Clearance Status: {{{clearanceStatus}}}
{{#if clearanceDurationSeconds}}Clearance Duration: {{{clearanceDurationSeconds}}} seconds{{/if}}

{{#if violations}}
Violations Detected:
{{#each violations}}
- Vehicle: {{{vehicleNumberPlate}}}, Location: {{{violationLocation}}}, Time: {{{violationTimestamp}}}. {{media url=imageEvidenceUri}}
{{/each}}
{{else}}
No violations detected.
{{/if}}

Provide a summary that is easy to understand for traffic authorities, highlighting key details and outcomes.`,
});

const greenCorridorIncidentSummaryFlow = ai.defineFlow(
  {
    name: 'greenCorridorIncidentSummaryFlow',
    inputSchema: GreenCorridorIncidentSummaryInputSchema,
    outputSchema: GreenCorridorIncidentSummaryOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
