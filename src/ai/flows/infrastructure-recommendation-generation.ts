'use server';
/**
 * @fileOverview This file defines a Genkit flow for generating infrastructure recommendations.
 * It analyzes traffic and pedestrian data from CCTV feeds to suggest improvements like new traffic signals or pedestrian crossings.
 *
 * - recommendInfrastructure - A function that handles the infrastructure recommendation process.
 * - InfrastructureRecommendationInput - The input type for the recommendInfrastructure function.
 * - InfrastructureRecommendationOutput - The return type for the recommendInfrastructure function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const InfrastructureRecommendationInputSchema = z.object({
  cctvFeedDataUris: z
    .array(
      z
        .string()
        .describe(
          "A photo or video frame from a CCTV feed, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
        )
    )
    .describe('An array of data URIs representing CCTV feed images or video frames.'),
  trafficDensityData: z.string().describe('A description of current traffic density and vehicle movement patterns.'),
  roadInfrastructureDescription: z.string().describe('A description of existing road infrastructure in the area, including presence or absence of signals, crossings, etc.'),
  pedestrianActivityDescription: z.string().describe('A description of pedestrian movement and crossing behavior in the area.'),
});
export type InfrastructureRecommendationInput = z.infer<typeof InfrastructureRecommendationInputSchema>;

const InfrastructureRecommendationOutputSchema = z.object({
  recommendations: z
    .array(
      z.object({
        type: z.enum(['traffic_signal', 'pedestrian_crossing']).describe('The type of infrastructure recommendation.'),
        location: z.string().describe('A specific description of the recommended location (e.g., "Intersection of Main St and Oak Ave").'),
        justification: z.string().describe('A detailed explanation of why this recommendation is necessary, referencing traffic, pedestrian, or infrastructure data.'),
        severityRating: z.enum(['high', 'medium', 'low']).describe('The urgency or criticality of implementing this recommendation (high, medium, or low).'),
      })
    )
    .describe('An array of specific, justified infrastructure recommendations.'),
  summary: z.string().describe('A concise summary of the analysis findings and overall infrastructure improvement suggestions.'),
});
export type InfrastructureRecommendationOutput = z.infer<typeof InfrastructureRecommendationOutputSchema>;

export async function recommendInfrastructure(input: InfrastructureRecommendationInput): Promise<InfrastructureRecommendationOutput> {
  return infrastructureRecommendationGenerationFlow(input);
}

const infrastructureRecommendationPrompt = ai.definePrompt({
  name: 'infrastructureRecommendationPrompt',
  input: {schema: InfrastructureRecommendationInputSchema},
  output: {schema: InfrastructureRecommendationOutputSchema},
  prompt: `You are an expert traffic planner and urban development specialist. Your task is to analyze the provided traffic and pedestrian data from CCTV feeds and generate specific, justified recommendations for new traffic signals or pedestrian crossings.\n\nConsider the following information carefully:\n\nTraffic Density: {{{trafficDensityData}}}\nRoad Infrastructure: {{{roadInfrastructureDescription}}}\nPedestrian Activity: {{{pedestrianActivityDescription}}}\n\nAlso, examine the CCTV footage provided below for visual context and specific observations:\n{{#each cctvFeedDataUris}}\n{{media url=this}}\n{{/each}}\n\nBased on your expert analysis, identify locations where new traffic signals or pedestrian crossings would significantly improve traffic flow, pedestrian safety, or address infrastructure gaps. For each recommendation, provide its type, a precise location, a detailed justification referencing the input data, and a severity rating (high, medium, or low) indicating its urgency. Finally, provide an overall summary of your findings and suggestions.`,
});

const infrastructureRecommendationGenerationFlow = ai.defineFlow(
  {
    name: 'infrastructureRecommendationGenerationFlow',
    inputSchema: InfrastructureRecommendationInputSchema,
    outputSchema: InfrastructureRecommendationOutputSchema,
  },
  async (input) => {
    const {output} = await infrastructureRecommendationPrompt(input);
    if (!output) {
      throw new Error('Failed to generate infrastructure recommendations.');
    }
    return output;
  }
);
