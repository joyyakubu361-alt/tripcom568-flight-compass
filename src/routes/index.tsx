import { Fragment, useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CircleDollarSign,
  Clock3,
  Leaf,
  Luggage,
  Plane,
  Search,
  ShieldCheck,
} from "lucide-react";

import americanAirlinesLogo from "@/assets/american-airlines-logo.png.asset.json";
import tripComLogo from "@/assets/trip-com-logo.png.asset.json";
import flightHero from "@/assets/flight-lookup-hero.jpg";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { findDemoTrip, type DemoTrip, type FlightSegmentDetails, type LayoverDetails } from "@/lib/flight-tracking";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Flight tracker | Trip.com" },
      { name: "description", content: "Look up your Trip.com flight itinerary with a booking tracking number." },
      { property: "og:title", content: "Flight tracker | Trip.com" },
      { property: "og:description", content: "Find your flight itinerary and review the details for your trip." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: FlightTrackerPage,
});

function FlightTrackerPage() {
  const [trackingNumber, setTrackingNumber] = useState("");
  const [trip, setTrip] = useState<DemoTrip | null>(null);
  const [error, setError] = useState("");

  function submitTrackingNumber(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const foundTrip = findDemoTrip(trackingNumber);
    if (!foundTrip) {
      setTrip(null);
      setError("We couldn't find that tracking number. Please check it and try again.");
      return;
    }
    setTrip(foundTrip);
  }

  function returnToSearch() {
    setTrip(null);
    setError("");
  }

  return (
    <main className="min-h-screen bg-background text-foreground">
      <header className="site-header">
        <a className="brand-link" href="https://www.trip.com/" aria-label="Trip.com home">
          <img className="brand-logo" src={tripComLogo.url} alt="Trip.com" width={150} height={37} />
        </a>
        <span className="header-promise"><ShieldCheck aria-hidden="true" size={16} />Your trip, all in one place</span>
      </header>

      {trip ? (
        <FlightDetails trip={trip} onBack={returnToSearch} />
      ) : (
        <>
          <section className="flight-hero" aria-labelledby="hero-title">
            <img className="flight-hero__photo" src={flightHero} alt="Airplane waiting at a sunny airport gate" width={1536} height={1024} fetchPriority="high" />
            <div className="flight-hero__content">
              <span className="eyebrow"><Plane aria-hidden="true" size={15} />TRAVEL, MADE EASY</span>
              <h1 id="hero-title">A little closer to takeoff.</h1>
              <p>Your flight details, right when you need them.</p>
            </div>
          </section>

          <section className="lookup-section" aria-labelledby="lookup-title">
            <div className="lookup-intro">
              <div>
                <p className="section-kicker">FLIGHT DETAILS</p>
                <h2 id="lookup-title">Find your trip</h2>
                <p className="lookup-description">Enter your tracking number to view your itinerary.</p>
              </div>
              <span className="secure-note"><ShieldCheck aria-hidden="true" size={16} />Secure lookup</span>
            </div>
            <form className="lookup-form" onSubmit={submitTrackingNumber} noValidate>
              <label className="tracking-field" htmlFor="tracking-number">
                <span>Tracking number</span>
                <span className="tracking-input-wrap">
                  <Search aria-hidden="true" className="tracking-search-icon" size={19} />
                  <Input
                    id="tracking-number"
                    name="tracking-number"
                    autoComplete="off"
                    spellCheck={false}
                    value={trackingNumber}
                    onChange={(event) => {
                      setTrackingNumber(event.target.value);
                      if (error) setError("");
                    }}
                    placeholder="Enter your tracking number"
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? "tracking-error" : undefined}
                    className="tracking-input"
                  />
                </span>
              </label>
              <Button className="lookup-button" type="submit" size="lg">Find my flight <ArrowRight aria-hidden="true" size={17} /></Button>
            </form>
            {error ? <p className="tracking-error" id="tracking-error" role="alert">{error}</p> : null}
          </section>
          <footer className="page-footer">
            <p>Questions about your booking? Get in touch with your travel provider.</p>
            <span>Plan less. Travel more.</span>
          </footer>
        </>
      )}
    </main>
  );
}

function FlightDetails({ trip, onBack }: { trip: DemoTrip; onBack: () => void }) {
  return (
    <section className="details-page" aria-labelledby="details-title">
      <button className="back-link" type="button" onClick={onBack}><ArrowLeft aria-hidden="true" size={16} />Back to flight lookup</button>

      <div className="details-heading">
        <div>
          <p className="section-kicker">YOUR TRIP</p>
          <h1 id="details-title">{trip.origin.city} to {trip.destination.city}</h1>
          <p className="traveler-line">Itinerary for <strong>{trip.traveler}</strong></p>
          {trip.time ? <p className="trip-time"><Clock3 aria-hidden="true" size={14} />Time · {trip.time}</p> : null}
        </div>
        <span className="booking-date"><span>DEPARTURE</span>{trip.dateLabel}</span>
      </div>

      <section className="trip-summary" aria-label="Trip overview">
        <div className="trip-summary__route"><span>FROM</span><strong>{trip.origin.city}</strong><small>{trip.origin.airport} ({trip.origin.code})</small></div>
        <ArrowRight aria-hidden="true" size={20} />
        <div className="trip-summary__route"><span>TO</span><strong>{trip.destination.city}</strong><small>{trip.destination.airport} ({trip.destination.code})</small></div>
        {trip.emissionsSummary ? (
          <div className="emissions-summary">
            <Leaf aria-hidden="true" size={18} />
            <span><strong>{trip.emissionsSummary}</strong><small>{trip.emissionsCaption ?? "Average emissions"}</small>{trip.emissionsNote ? <small>{trip.emissionsNote}</small> : null}</span>
          </div>
        ) : null}
        {trip.fare ? <div className="fare-summary"><CircleDollarSign aria-hidden="true" size={18} /><span><strong>{trip.fare}</strong><small>Fare</small></span></div> : null}
      </section>

      {trip.extraDetails ? (
        <section className="trip-extra" aria-label="Additional ticket details">
          <p className="section-kicker">TICKET DETAILS</p>
          <div className="trip-extra__items">
            {trip.extraDetails.map((detail) => <div className="trip-extra__item" key={detail.label}><span>{detail.label}</span><strong>{detail.value}</strong></div>)}
          </div>
        </section>
      ) : null}

      {trip.segments.map((segment) => (
        <Fragment key={segment.flightNumber}>
          <FlightLeg segment={segment} />
          {segment.layoverAfter ? <LayoverNote layover={segment.layoverAfter} /> : null}
        </Fragment>
      ))}

      {trip.segments.length > 0 ? (
        <div className="below-flight-note">
          <span className="notice-icon"><Clock3 aria-hidden="true" size={19} /></span>
          <p><strong>Flight times shown in local time</strong><span>Confirm current departure and gate information with the airlines before travel.</span></p>
        </div>
      ) : null}

      <div className="details-footer"><span>Departing flight · {trip.dateLabel}</span><img src={tripComLogo.url} alt="Trip.com" width={110} height={27} /></div>
    </section>
  );
}

function FlightLeg({ segment }: { segment: FlightSegmentDetails }) {
  const logo = segment.airline === "American" ? americanAirlinesLogo.url : null;
  const hasAmenities = Boolean(segment.amenities?.length || segment.delayNote || segment.contrail);

  return (
    <article className="flight-card itinerary-leg" aria-label={`Flight ${segment.flightNumber}: ${segment.departureCode} to ${segment.arrivalCode}`}>
      <div className="flight-card__top">
        <div className="route-heading">
          <p className="section-kicker">DEPARTING FLIGHT · {segment.airline.toUpperCase()}</p>
          <h2>{segment.departureCode} <ArrowRight aria-hidden="true" size={17} /> {segment.arrivalCode}</h2>
        </div>
        <span className="flight-number">{segment.flightNumber}</span>
      </div>

      <div className="flight-route">
        <div className="route-endpoint">
          <span className="airport-time">{segment.departureTime}</span>
          <span className="airport-code">{segment.departureCode}</span>
          <strong>{segment.departureAirport}</strong>
        </div>
        <div className="route-duration" aria-label={`Flight duration: ${segment.duration}`}>
          <span>{segment.duration}</span>
          <div className="route-line"><span><Plane aria-hidden="true" size={16} /></span></div>
          <span>Travel time</span>
        </div>
        <div className="route-endpoint route-endpoint--arrival">
          <span className="airport-time">{segment.arrivalTime}</span>
          <span className="airport-code">{segment.arrivalCode}</span>
          <strong>{segment.arrivalAirport}</strong>
        </div>
      </div>

      <div className="flight-card__footer">
        <div className="airline-block">
          {logo ? <img className="airline-logo" src={logo} alt="American Airlines" width={42} height={42} /> : <span className="airline-mark" aria-hidden="true"><Plane size={18} /></span>}
          <div><strong>{segment.airline}</strong><span>{segment.flightNumber}</span></div>
        </div>
        {segment.aircraft ? <span className="flight-detail"><Plane aria-hidden="true" size={17} /><span><strong>{segment.aircraft}</strong><small>Aircraft</small></span></span> : null}
        <span className="flight-detail"><Luggage aria-hidden="true" size={17} /><span><strong>{segment.cabin}</strong><small>Cabin</small></span></span>
        {segment.emissions ? <span className="flight-detail"><Leaf aria-hidden="true" size={17} /><span><strong>{segment.emissions}</strong><small>Emissions estimate</small></span></span> : null}
      </div>

      {hasAmenities ? (
        <div className="flight-amenities">
          {segment.amenities?.map((amenity) => <span key={amenity}><Check aria-hidden="true" size={14} />{amenity}</span>)}
          {segment.delayNote ? <span><Clock3 aria-hidden="true" size={14} />{segment.delayNote}</span> : null}
          {segment.contrail ? <span><Leaf aria-hidden="true" size={14} />Contrail warming potential: {segment.contrail}</span> : null}
        </div>
      ) : null}
    </article>
  );
}

function LayoverNote({ layover }: { layover: LayoverDetails }) {
  return (
    <div className="layover-note">
      <Clock3 aria-hidden="true" size={16} />
      <span><strong>{layover.duration} layover · {layover.city} ({layover.airportCode})</strong>{layover.note ? <small>{layover.note}</small> : null}</span>
    </div>
  );
}