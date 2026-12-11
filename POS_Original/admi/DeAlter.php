<?php

namespace Admi;

/**
 * DeAlter
 *
 * @Table(name="de_alter")
 * @Entity
 */
class DeAlter
{
    public function getASClassName()
    {
        return 'Admi.DeAlter';
    }

    /**
     * @var string $cveArt
     *
     * @Column(name="cve_art", type="string", length=30, nullable=false)
     */
    public $cveArt;

    /**
     * @var string $codAlt
     *
     * @Column(name="cod_alt", type="string", length=30, nullable=false)
     * @Id
     */
    public $codAlt;

    /**
     * @var string $claAlt
     *
     * @Column(name="cla_alt", type="string", length=6, nullable=false)
     * @Id
     */
    public $claAlt;

    /**
     * @var string $cveAlm
     *
     * @Column(name="cve_alm", type="string", length=3, nullable=false)
     */
    public $cveAlm;

    /**
     * @var Zend_Date $fVencim
     *
     * @Column(name="f_vencim", type="date", nullable=true)
     */
    public $fVencim;


    /**
     * Set cveArt
     *
     * @param string $cveArt
     */
    public function setCveArt($cveArt)
    {
        $this->cveArt = $cveArt;
    }

    /**
     * Get cveArt
     *
     * @return string $cveArt
     */
    public function getCveArt()
    {
        return $this->cveArt;
    }

    /**
     * Set codAlt
     *
     * @param string $codAlt
     */
    public function setCodAlt($codAlt)
    {
        $this->codAlt = $codAlt;
    }

    /**
     * Get codAlt
     *
     * @return string $codAlt
     */
    public function getCodAlt()
    {
        return $this->codAlt;
    }

    /**
     * Set claAlt
     *
     * @param string $claAlt
     */
    public function setClaAlt($claAlt)
    {
        $this->claAlt = $claAlt;
    }

    /**
     * Get claAlt
     *
     * @return string $claAlt
     */
    public function getClaAlt()
    {
        return $this->claAlt;
    }

    /**
     * Set cveAlm
     *
     * @param string $cveAlm
     */
    public function setCveAlm($cveAlm)
    {
        $this->cveAlm = $cveAlm;
    }

    /**
     * Get cveAlm
     *
     * @return string $cveAlm
     */
    public function getCveAlm()
    {
        return $this->cveAlm;
    }

    /**
     * Set fVencim
     *
     * @param date $fVencim
     */
    public function setFVencim($fVencim)
    {
        $this->fVencim = $fVencim;
    }

    /**
     * Get fVencim
     *
     * @return date $fVencim
     */
    public function getFVencim()
    {
        return $this->fVencim;
    }
}