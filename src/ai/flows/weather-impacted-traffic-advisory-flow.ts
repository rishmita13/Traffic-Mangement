'use server';
/**
 * @fileOverview This file implements a Genkit flow for providing AI-generated,
 * personalized traffic advisories based on current and predicted weather conditions
 * for a driver's route.
 *
 * - weatherImpactedTrafficAdvisory - A function that provides weather-impacted traffic advisories.
 * - WeatherImpactedTrafficAdvisoryInput - The input type for the weatherImpactedTrafficAdvisory function.
 * - WeatherImpactedTrafficAdvisoryOutput - The return type for the weatherImpactedTrafficAdvisory function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const WeatherImpactedTrafficAdvisoryInputSchema = z.object({
  driverRouteOrigin: z
    .string()
    .describe("The driver's starting location or origin of the route."),
  driverRouteDestination: z
    .string()
    .describe("The driver's destination or end of the route."),
  currentWeather: z
    .string()
    .describe("A description of the current weather conditions (e.g., 'Heavy rain, low visibility')."),
  predictedWeather: z
    .string()
    .describe(
      "A description of the predicted weather conditions for the route duration (e.g., 'Rain expected to clear in 2 hours')."
    ),
  trafficConditions: z
    .string()
    .describe("A summary of current traffic conditions on the route (e.g., 'Moderate traffic, no major incidents')."),
});
export type WeatherImpactedTrafficAdvisoryInput = z.infer<
  typeof WeatherImpactedTrafficAdvisoryInputSchema
>;

const WeatherImpactedTrafficAdvisoryOutputSchema = z.object({
  advisoryText: z
    .string()
    .describe('A personalized traffic advisory explaining weather impacts on the route.'),
  cautionaryMeasures: z
    .array(z.string())
    .describe('A list of suggested cautionary measures for the driver.'),
  alternativeRoutes: z
    .array(z.string())
    .describe('A list of alternative route suggestions, if applicable.'),
});
export type WeatherImpactedTrafficAdvisoryOutput = z.infer<
  typeof WeatherImpactedTrafficAdvisoryOutputSchema
>;

export async function weatherImpactedTrafficAdvisory(
  input: WeatherImpactedTrafficAdvisoryInput
): Promise<WeatherImpactedTrafficAdvisoryOutput> {
  return weatherImpactedTrafficAdvisoryFlow(input);
}

const weatherImpactedTrafficAdvisoryPrompt = ai.definePrompt({
  name: 'weatherImpactedTrafficAdvisoryPrompt',
  input: {schema: WeatherImpactedTrafficAdvisoryInputSchema},
  output: {schema: WeatherImpactedTrafficAdvisoryOutputSchema},
  prompt: `You are an AI-powered traffic advisor. Your task is to provide a personalized traffic advisory to a driver, focusing on how current and predicted weather conditions will impact their journey, suggest cautionary measures, and offer alternative routes if necessary. Be helpful, clear, and concise.

Driver's Route:
  Origin: {{{driverRouteOrigin}}}
  Destination: {{{driverRouteDestination}}}

Current Weather: {{{currentWeather}}}
Predicted Weather: {{{predictedWeather}}}
Traffic Conditions: {{{trafficConditions}}}

Based on the above information, generate a personalized traffic advisory.`,
});

const weatherImpactedTrafficAdvisoryFlow = ai.defineFlow(
  {
    name: 'weatherImpactedTrafficAdvisoryFlow',
    inputSchema: WeatherImpactedTrafficAdvisoryInputSchema,
    outputSchema: WeatherImpactedTrafficAdvisoryOutputSchema,
  },
  async (input) => {
    const {output} = await weatherImpactedTrafficAdvisoryPrompt(input);
    if (!output) {
      throw new Error('Failed to generate weather-impacted traffic advisory.');
    }
    return output;
  }
);
