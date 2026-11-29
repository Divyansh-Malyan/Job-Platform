import React, { useEffect, useState } from "react";
import "./EditRecruiterCompany.css";
import toast from "react-hot-toast";
import useUserStore from "../../store/userStore";
import { imageTypes, saveMedia } from "../../utils/uploadFiles";
import { getRecruiterProfile, updateRecruiter } from "../../api/recruiterApi";
import { updateCompany } from "../../api/companyApi";
import { Riple } from "react-loading-indicators";

const EditRecruiterCompany = () => {
    const profile =
        useUserStore(
            (state) => state.profile
        );
    const [loading, setLoading] =
        useState(true);

    const [saving, setSaving] = useState(false);
    const [recruiter, setRecruiter] = useState({
        name: "",
        designation: "",
        linkedin: "",
        profile_photo: null
    });

    const [company, setCompany] = useState({
        company_name: "",
        industry: "",
        location: "",
        website: "",
        logo_url: null,
        description: ""
    });
    const accountId = profile?.id;
    useEffect(() => {
        if (!accountId) return;
        let active = true;
        async function load() {
            try {
                const data = await getRecruiterProfile(accountId);
                if (!active) return;
                setRecruiter({
                    name:
                        data.recruiter?.name || "",
                    designation:
                        data.recruiter?.designation || "",
                    linkedin:
                        data.recruiter?.linkedin || "",
                    profile_photo:
                        data.recruiter?.profile_photo || null
                });

                setCompany({
                    company_name:
                        data.company?.company_name || "",
                    industry:
                        data.company?.industry || "",
                    location:
                        data.company?.location || "",
                    website:
                        data.company?.website || "",
                    logo_url:
                        data.company?.logo_url || null,
                    description:
                        data.company?.description || ""
                });
            } catch {
                if (active) toast.error("Failed to load profile.");
            } finally {
                if (active) setLoading(false);
            }
        }
        load();
        return () => { active = false; };
    }, [accountId]);

    const handleRecruiterChange = (e) => {

        const { name, value } = e.target;

        setRecruiter((prev) => ({
            ...prev,
            [name]: value
        }));

    };

    const handleCompanyChange = (e) => {

        const { name, value } = e.target;

        setCompany((prev) => ({
            ...prev,
            [name]: value
        }));

    };

    const handleRecruiterPhoto = (e) => {

        setRecruiter((prev) => ({
            ...prev,
            profile_photo: e.target.files[0]
        }));

    };

    const handleCompanyLogo = (e) => {

        setCompany((prev) => ({
            ...prev,
            logo_url: e.target.files[0]
        }));

    };

    const handleRecruiterSave =
        async () => {
            if (!profile || saving) return;
            setSaving(true);

            try {

                const { profile_photo: media, ...fields } = recruiter;
                if (media instanceof File || media === false) {
                    const reference = await saveMedia("recruiter-photo", media === false ? null : media);
                    setRecruiter(prev => ({ ...prev, profile_photo: reference }));
                }
                await updateRecruiter(profile.id, fields);
                toast.success(
                    "Recruiter updated successfully"
                );

            } catch (error) {

                toast.error(
                    error.response?.data?.message || error.message ||
                    "Something went wrong"
                );
            } finally {
                setSaving(false);
            }

        };

    const handleCompanySave =
        async () => {
            if (!profile || saving) return;
            setSaving(true);

            try {

                const { logo_url: media, ...fields } = company;
                if (media instanceof File || media === false) {
                    const reference = await saveMedia("company-logo", media === false ? null : media);
                    setCompany(prev => ({ ...prev, logo_url: reference }));
                }
                await updateCompany(profile.company_id, fields);
                toast.success(
                    "Company updated successfully"
                );

            } catch (error) {

                toast.error(
                    error.response?.data?.message || error.message ||
                    "Something went wrong"
                );
            } finally {
                setSaving(false);
            }

        };


    if (loading && accountId) {
        return (
            <div className="jobs-loader">
                <Riple
                    color="#35b0a7"
                    size="large"
                />
            </div>
        );
    }

    return (

        <div className="edit-company-page">

            <section className="edit-company-hero">

                <h1>Edit Profile</h1>

                <p>
                    Manage recruiter and company information.
                </p>

            </section>

            <div className="edit-company-container">

                {/* Recruiter Information */}

                <section className="edit-card">

                    <h2>Recruiter Information</h2>

                    <div className="form-grid">

                        <div className="form-group">

                            <label>Name *</label>

                            <input
                                type="text"
                                name="name"
                                value={recruiter.name}
                                onChange={handleRecruiterChange}
                                placeholder="John Smith"
                            />

                        </div>

                        <div className="form-group">

                            <label>Designation *</label>

                            <input
                                type="text"
                                name="designation"
                                value={recruiter.designation}
                                onChange={handleRecruiterChange}
                                placeholder="Senior Talent Acquisition"
                            />

                        </div>

                        <div className="form-group full-width">

                            <label>LinkedIn</label>

                            <input
                                type="text"
                                name="linkedin"
                                value={recruiter.linkedin}
                                onChange={handleRecruiterChange}
                                placeholder="linkedin.com/in/johnsmith"
                            />

                        </div>

                        <div className="form-group full-width">

                            <label>Profile Photo</label>

                            <input
                                type="file"
                                accept={imageTypes}
                                onChange={handleRecruiterPhoto}
                            />

                            {recruiter.profile_photo && <button type="button" onClick={() =>
                                setRecruiter(prev => ({ ...prev, profile_photo: false }))}>Remove photo on save</button>}
                            {recruiter.profile_photo === false && <p>The photo will be removed on save.</p>}
                            {
                                recruiter.profile_photo && (
                                    <img
                                        src={
                                            recruiter.profile_photo instanceof File
                                                ? URL.createObjectURL(
                                                    recruiter.profile_photo
                                                )
                                                : recruiter.profile_photo
                                        }
                                        alt="Recruiter"
                                        className="preview-image"
                                    />
                                )
                            }

                        </div>


                    </div>

                    <button
                        className="primary-btn"
                        disabled={saving}
                        onClick={handleRecruiterSave}
                    >
                        Save Recruiter
                    </button>

                </section>

                {/* Company Information */}

                <section className="edit-card">

                    <h2>Company Information</h2>

                    <div className="form-grid">

                        <div className="form-group">

                            <label>Company Name *</label>

                            <input
                                type="text"
                                name="company_name"
                                value={company.company_name}
                                onChange={handleCompanyChange}
                                placeholder="Google"
                            />

                        </div>

                        <div className="form-group">

                            <label>Industry</label>

                            <input
                                type="text"
                                name="industry"
                                value={company.industry}
                                onChange={handleCompanyChange}
                                placeholder="Technology"
                            />

                        </div>

                        <div className="form-group">

                            <label>Location</label>

                            <input
                                type="text"
                                name="location"
                                value={company.location}
                                onChange={handleCompanyChange}
                                placeholder="Bangalore"
                            />

                        </div>

                        <div className="form-group">

                            <label>Website</label>

                            <input
                                type="text"
                                name="website"
                                value={company.website}
                                onChange={handleCompanyChange}
                                placeholder="https://google.com"
                            />

                        </div>

                        <div className="form-group full-width">

                            <label>Company Logo</label>

                            <input
                                type="file"
                                accept={imageTypes}
                                onChange={handleCompanyLogo}
                            />

                            {company.logo_url && <button type="button" onClick={() =>
                                setCompany(prev => ({ ...prev, logo_url: false }))}>Remove logo on save</button>}
                            {company.logo_url === false && <p>The logo will be removed on save.</p>}
                            {
                                company.logo_url && (
                                    <img
                                        src={
                                            company.logo_url instanceof File
                                                ? URL.createObjectURL(
                                                    company.logo_url
                                                )
                                                : company.logo_url
                                        }
                                        alt="Company Logo"
                                        className="preview-image"
                                    />
                                )
                            }

                        </div>

                    </div>

                    <button
                        className="primary-btn"
                        disabled={saving}
                        onClick={handleCompanySave}
                    >
                        Save Company
                    </button>

                </section>

                {/* About Company */}

                <section className="edit-card">

                    <h2>About Company</h2>

                    <div className="form-group">

                        <textarea
                            rows="7"
                            name="description"
                            value={company.description}
                            onChange={handleCompanyChange}
                            placeholder="Write about your company..."
                        />

                    </div>

                    <button
                        className="primary-btn"
                        disabled={saving}
                        onClick={handleCompanySave}
                    >
                        Save Description
                    </button>

                </section>

            </div>

        </div>

    );
};

export default EditRecruiterCompany;