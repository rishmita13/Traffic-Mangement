'use server';
/**
 * @fileOverview This file implements a Genkit flow for analyzing the impact of simulated road closures.
 * It generates a detailed report on predicted traffic congestion, provides alternative routing strategies,
 * and explains the rationale behind these suggestions for traffic planners.
 *
 * - digitalTwinSimulationAnalysisReport - A function that handles the digital twin simulation analysis process.
 * - DigitalTwinSimulationAnalysisReportInput - The input type for the digitalTwinSimulationAnalysisReport function.
 * - DigitalTwinSimulationAnalysisReportOutput - The return type for the digitalTwinSimulationAnalysisReport function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const DigitalTwinSimulationAnalysisReportInputSchema = z.object({
  closedRoads: z
    .array(z.string())
    .describe('An array of road names or identifiers that are simulated to be closed.'),
  simulationReason: z
    .string()
    .describe(
      'The reason for the simulated road closure (e.g., "marathon event", "protest", "road maintenance").'
    ),
  currentTrafficData: z
    .string()
    .describe('A summary of current real-time traffic conditions in the affected area.'),
  currentWeatherConditions: z
    .string()
    .describe('Current weather conditions that might impact traffic flow (e.g., "clear", "heavy rain", "fog").'),
  affectedAreas: z
    .array(z.string())
    .describe('A list of major areas or intersections expected to be affected by the closure.'),
});
export type DigitalTwinSimulationAnalysisReportInput = z.infer<
  typeof DigitalTwinSimulationAnalysisReportInputSchema
>;

const DigitalTwinSimulationAnalysisReportOutputSchema = z.object({
  predictedCongestionImpact: z
    .string()
    .describe(
      'A detailed narrative describing the expected traffic congestion, including specific bottlenecks, predicted delays, and most affected routes.'
    ),
  alternativeRoutingStrategy: z
    .string()
    .describe(
      'A clear description of recommended alternative routes, possibly including key waypoints or directions, to mitigate congestion.'
    ),
  rationale: z
    .string()
    .describe(
      'The reasoning and analysis behind the suggested alternative routes and the predicted congestion impact.'
    ),
  severityRating: z
    .number()
    .min(1)
    .max(5)
    .describe(
      'A numerical rating of the overall predicted congestion severity, where 1 is low and 5 is severe.'
    ),
});
export type DigitalTwinSimulationAnalysisReportOutput = z.infer<
  typeof DigitalTwinSimulationAnalysisReportOutputSchema
>;

export async function digitalTwinSimulationAnalysisReport(
  input: DigitalTwinSimulationAnalysisReportInput
): Promise<DigitalTwinSimulationAnalysisReportOutput> {
  return digitalTwinSimulationAnalysisReportFlow(input);
}

const prompt = ai.definePrompt({
  name: 'digitalTwinSimulationAnalysisReportPrompt',
  input: { schema: DigitalTwinSimulationAnalysisReportInputSchema },
  output: { schema: DigitalTwinSimulationAnalysisReportOutputSchema },
  prompt: `You are an AI traffic planner specializing in urban mobility and congestion management. Your task is to analyze a simulated road closure scenario and provide a detailed report including predicted congestion impact, alternative routing strategies, and a clear rationale.

**Scenario Details:**
- Roads to be closed: {{{closedRoads}}}
- Reason for closure: {{{simulationReason}}}
- Current traffic conditions: {{{currentTrafficData}}}
- Current weather conditions: {{{currentWeatherConditions}}}
- Major areas/intersections expected to be affected: {{{affectedAreas}}}

**Based on the above information, provide:**
1.  **Predicted Congestion Impact:** Describe in detail the expected traffic congestion. Identify specific bottlenecks, predicted delays, and the routes that will be most affected.
2.  **Alternative Routing Strategy:** Propose clear and effective alternative routes to mitigate the predicted congestion. Include any key waypoints or general directions that drivers should follow.
3.  **Rationale:** Explain the reasoning and analysis behind both your congestion predictions and the suggested alternative routes. Justify why these specific routes are recommended.
4.  **Severity Rating:** Provide an overall severity rating for the predicted congestion on a scale of 1 to 5, where 1 means low impact and 5 means severe impact.`,
});

const digitalTwinSimulationAnalysisReportFlow = ai.defineFlow(
  {
    name: 'digitalTwinSimulationAnalysisReportFlow',
    inputSchema: DigitalTwinSimulationAnalysisReportInputSchema,
    outputSchema: DigitalTwinSimulationAnalysisReportOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
